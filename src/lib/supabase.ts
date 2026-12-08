import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const anon = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseConfigured = Boolean(url?.trim() && anon?.trim());

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(url!.trim(), anon!.trim(), {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;

export type ProfileRow = {
  id: string;
  full_name: string | null;
  email: string | null;
  role: 'user' | 'admin';
  available_balance_usdt: number;
  created_at: string;
};

export type PackageRow = {
  id: string;
  name: string;
  tier_order: number;
  featured: boolean;
  price_usdt: number;
  hashrate_mh: number;
  duration_days: number;
  daily_rate_percent: number;
  active: boolean;
};

export type ContractRow = {
  id: string;
  user_id: string;
  package_id: string;
  package_name: string;
  principal_usdt: number;
  hashrate_mh: number;
  daily_rate_percent: number;
  daily_reward_usdt: number;
  duration_days: number;
  start_date: string;
  end_date: string;
  status: 'pending' | 'active' | 'completed' | 'cancelled';
  total_rewards_paid_usdt: number;
};

export type PlatformStatsRow = {
  total_hashrate_mh: number;
  active_contracts: number;
  active_workers: number;
  mining_devices: number;
  pool_performance_percent: number;
  updated_at: string;
};
