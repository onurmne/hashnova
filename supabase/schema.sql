-- HASHNOVA internal allocation model (no external mining pool)
-- Run this in Supabase → SQL Editor → New query → Run

-- Extensions
create extension if not exists "pgcrypto";

-- Profiles (1:1 with auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  email text,
  role text not null default 'user' check (role in ('user', 'admin')),
  available_balance_usdt numeric(18,6) not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Package catalog
create table if not exists public.packages (
  id text primary key,
  name text not null,
  tier_order int not null,
  featured boolean not null default false,
  price_usdt numeric(18,2) not null,
  hashrate_mh numeric(18,2) not null,
  duration_days int not null,
  daily_rate_percent numeric(8,4) not null,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

-- Contracts (purchased packages)
create table if not exists public.contracts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  package_id text not null references public.packages(id),
  package_name text not null,
  principal_usdt numeric(18,2) not null,
  hashrate_mh numeric(18,2) not null,
  daily_rate_percent numeric(8,4) not null,
  daily_reward_usdt numeric(18,6) not null,
  duration_days int not null,
  start_date date not null default (timezone('utc', now()))::date,
  end_date date not null,
  status text not null default 'active' check (status in ('pending', 'active', 'completed', 'cancelled')),
  total_rewards_paid_usdt numeric(18,6) not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists contracts_user_id_idx on public.contracts(user_id);
create index if not exists contracts_status_idx on public.contracts(status);

-- Ledger (all money movements)
create table if not exists public.ledger_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  contract_id uuid references public.contracts(id) on delete set null,
  entry_type text not null check (entry_type in (
    'deposit', 'withdrawal', 'contract_allocation', 'mining_reward', 'principal_return'
  )),
  amount_usdt numeric(18,6) not null,
  reference text,
  status text not null default 'completed' check (status in ('pending', 'completed', 'cancelled')),
  created_at timestamptz not null default now()
);

create index if not exists ledger_user_id_idx on public.ledger_entries(user_id);

-- Deposits (USDT TRC20)
create table if not exists public.deposits (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  amount_usdt numeric(18,2) not null,
  tx_hash text not null,
  network text not null default 'TRC20',
  status text not null default 'pending' check (status in ('pending', 'completed', 'rejected')),
  admin_note text,
  created_at timestamptz not null default now(),
  processed_at timestamptz
);

create unique index if not exists deposits_tx_hash_uidx on public.deposits(tx_hash);

-- Withdrawals
create table if not exists public.withdrawals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  amount_usdt numeric(18,2) not null,
  wallet_address text not null,
  network text not null default 'TRC20',
  status text not null default 'pending' check (status in ('pending', 'completed', 'rejected', 'cancelled')),
  admin_note text,
  created_at timestamptz not null default now(),
  processed_at timestamptz
);

-- Platform stats cache (derived from sold packages)
create table if not exists public.platform_stats (
  id int primary key default 1 check (id = 1),
  total_hashrate_mh numeric(18,2) not null default 0,
  active_contracts int not null default 0,
  active_workers int not null default 0,
  mining_devices int not null default 0,
  pool_performance_percent numeric(5,2) not null default 98.50,
  updated_at timestamptz not null default now()
);

insert into public.platform_stats (id) values (1) on conflict (id) do nothing;

-- Seed packages (internal allocation model)
insert into public.packages (id, name, tier_order, featured, price_usdt, hashrate_mh, duration_days, daily_rate_percent)
values
  ('starter',  'Starter',  1, false, 100,    50,   90,  0.70),
  ('pro',      'Pro',      2, true,  500,   300,  120,  0.85),
  ('advanced', 'Advanced', 3, false, 2000, 1500,  180,  1.00),
  ('ultimate', 'Ultimate', 4, false, 5000, 4500,  365,  1.15)
on conflict (id) do update set
  price_usdt = excluded.price_usdt,
  hashrate_mh = excluded.hashrate_mh,
  duration_days = excluded.duration_days,
  daily_rate_percent = excluded.daily_rate_percent,
  featured = excluded.featured,
  name = excluded.name;

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, role)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    case when lower(new.email) = 'onurmne@gmail.com' then 'admin' else 'user' end
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Refresh platform stats from active contracts
create or replace function public.refresh_platform_stats()
returns void
language plpgsql
security definer set search_path = public
as $$
declare
  v_hash numeric(18,2);
  v_contracts int;
begin
  select coalesce(sum(hashrate_mh), 0), count(*)
    into v_hash, v_contracts
  from public.contracts
  where status = 'active';

  update public.platform_stats set
    total_hashrate_mh = v_hash,
    active_contracts = v_contracts,
    active_workers = v_contracts,
    mining_devices = greatest(1, ceil(v_contracts::numeric / 5.0)),
    updated_at = now()
  where id = 1;
end;
$$;

-- Daily mining rewards for active contracts (call via cron / Edge Function / manual SQL)
create or replace function public.distribute_daily_rewards()
returns integer
language plpgsql
security definer set search_path = public
as $$
declare
  r record;
  n int := 0;
  today date := (timezone('utc', now()))::date;
begin
  for r in
    select * from public.contracts
    where status = 'active'
      and start_date <= today
      and end_date >= today
  loop
    -- one reward per contract per calendar day
    if exists (
      select 1 from public.ledger_entries le
      where le.contract_id = r.id
        and le.entry_type = 'mining_reward'
        and (le.created_at at time zone 'utc')::date = today
    ) then
      continue;
    end if;

    insert into public.ledger_entries (user_id, contract_id, entry_type, amount_usdt, reference, status)
    values (r.user_id, r.id, 'mining_reward', r.daily_reward_usdt, 'daily:' || r.id::text || ':' || today::text, 'completed');

    update public.profiles
      set available_balance_usdt = available_balance_usdt + r.daily_reward_usdt,
          updated_at = now()
    where id = r.user_id;

    update public.contracts
      set total_rewards_paid_usdt = total_rewards_paid_usdt + r.daily_reward_usdt
    where id = r.id;

    n := n + 1;
  end loop;

  -- complete expired contracts: return principal
  for r in
    select * from public.contracts
    where status = 'active' and end_date < today
  loop
    insert into public.ledger_entries (user_id, contract_id, entry_type, amount_usdt, reference, status)
    values (r.user_id, r.id, 'principal_return', r.principal_usdt, 'end:' || r.id::text, 'completed');

    update public.profiles
      set available_balance_usdt = available_balance_usdt + r.principal_usdt,
          updated_at = now()
    where id = r.user_id;

    update public.contracts set status = 'completed' where id = r.id;
  end loop;

  perform public.refresh_platform_stats();
  return n;
end;
$$;

-- RLS
alter table public.profiles enable row level security;
alter table public.packages enable row level security;
alter table public.contracts enable row level security;
alter table public.ledger_entries enable row level security;
alter table public.deposits enable row level security;
alter table public.withdrawals enable row level security;
alter table public.platform_stats enable row level security;

-- Profiles policies
create policy "profiles_select_own" on public.profiles for select using (
  auth.uid() = id or exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
);
create policy "profiles_update_own" on public.profiles for update using (
  auth.uid() = id
);

-- Packages: public read
create policy "packages_public_read" on public.packages for select using (true);

-- Contracts
create policy "contracts_select_own" on public.contracts for select using (
  auth.uid() = user_id or exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
);
create policy "contracts_insert_own" on public.contracts for insert with check (auth.uid() = user_id);

-- Ledger
create policy "ledger_select_own" on public.ledger_entries for select using (
  auth.uid() = user_id or exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
);

-- Deposits
create policy "deposits_select_own" on public.deposits for select using (
  auth.uid() = user_id or exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
);
create policy "deposits_insert_own" on public.deposits for insert with check (auth.uid() = user_id);

-- Withdrawals
create policy "withdrawals_select_own" on public.withdrawals for select using (
  auth.uid() = user_id or exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
);
create policy "withdrawals_insert_own" on public.withdrawals for insert with check (auth.uid() = user_id);

-- Platform stats: public read
create policy "platform_stats_public_read" on public.platform_stats for select using (true);
