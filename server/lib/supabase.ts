import { createClient, type SupabaseClient } from '@supabase/supabase-js';

let adminClient: SupabaseClient | null = null;
let cachedConfigKey = '';

function readEnv(): { url: string; anonKey: string; serviceKey: string } {
  return {
    url: (process.env.SUPABASE_URL ?? '').trim(),
    anonKey: (process.env.SUPABASE_ANON_KEY ?? '').trim(),
    serviceKey: (process.env.SUPABASE_SERVICE_ROLE_KEY ?? '').trim(),
  };
}

function isPlaceholder(val: string): boolean {
  return (
    !val ||
    val.includes('YOUR_PROJECT_REF') ||
    val.includes('YOUR_SUPABASE_') ||
    val.length < 12
  );
}

export function isSupabaseConfigured(): boolean {
  const { url, anonKey, serviceKey } = readEnv();
  return (
    url.startsWith('http') &&
    !isPlaceholder(url) &&
    !isPlaceholder(anonKey) &&
    !isPlaceholder(serviceKey)
  );
}

export function getSupabaseAdmin(): SupabaseClient {
  if (!isSupabaseConfigured()) {
    throw new Error(
      'Supabase is not configured. Add SUPABASE_URL, SUPABASE_ANON_KEY, and SUPABASE_SERVICE_ROLE_KEY to your .env file.',
    );
  }
  const { url, serviceKey } = readEnv();
  const keySignature = `${url}:${serviceKey}`;
  if (!adminClient || cachedConfigKey !== keySignature) {
    adminClient = createClient(url, serviceKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    });
    cachedConfigKey = keySignature;
  }
  return adminClient;
}

export function getSupabaseAnon(accessToken?: string): SupabaseClient {
  if (!isSupabaseConfigured()) {
    throw new Error(
      'Supabase is not configured. Add SUPABASE_URL, SUPABASE_ANON_KEY, and SUPABASE_SERVICE_ROLE_KEY to your .env file.',
    );
  }
  const { url, anonKey } = readEnv();
  return createClient(url, anonKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
    ...(accessToken
      ? {
          global: {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          },
        }
      : {}),
  });
}

