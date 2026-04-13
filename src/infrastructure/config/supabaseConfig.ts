import Constants from 'expo-constants';

type SupabaseExtra = {
  supabaseUrl?: string;
  supabaseAnonKey?: string;
};

function getExtra(): SupabaseExtra {
  const expoConfig = Constants.expoConfig ?? Constants.manifest2?.extra;
  const extra = (expoConfig as { extra?: SupabaseExtra } | null | undefined)?.extra;
  return extra ?? {};
}

export function getSupabaseConfig(): { url: string; anonKey: string } {
  const { supabaseUrl, supabaseAnonKey } = getExtra();
  const url = supabaseUrl?.trim() ?? '';
  const anonKey = supabaseAnonKey?.trim() ?? '';

  if (!url || !anonKey) {
    throw new Error(
      'Missing Supabase config. Set SUPABASE_URL and SUPABASE_ANON_KEY in your environment, then restart Expo.',
    );
  }

  return { url, anonKey };
}

