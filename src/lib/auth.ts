import { isSupabaseConfigured, supabase, type ProfileRow } from './supabase';

export async function signInWithEmail(email: string, password: string) {
  if (!supabase) {
    return { ok: false as const, error: 'Supabase is not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.' };
  }
  const { data, error } = await supabase.auth.signInWithPassword({
    email: email.trim(),
    password,
  });
  if (error) return { ok: false as const, error: error.message };
  return { ok: true as const, session: data.session, user: data.user };
}

export async function signUpWithEmail(fullName: string, email: string, password: string) {
  if (!supabase) {
    return { ok: false as const, error: 'Supabase is not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.' };
  }
  const { data, error } = await supabase.auth.signUp({
    email: email.trim(),
    password,
    options: {
      data: { full_name: fullName.trim() },
    },
  });
  if (error) return { ok: false as const, error: error.message };
  return { ok: true as const, session: data.session, user: data.user };
}

export async function signOut() {
  if (!supabase) return;
  await supabase.auth.signOut();
}

export async function getSession() {
  if (!supabase) return null;
  const { data } = await supabase.auth.getSession();
  return data.session;
}

export async function getProfile(userId: string): Promise<ProfileRow | null> {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('profiles')
    .select('id, full_name, email, role, available_balance_usdt, created_at')
    .eq('id', userId)
    .maybeSingle();
  if (error) return null;
  return data as ProfileRow | null;
}

export { isSupabaseConfigured };
