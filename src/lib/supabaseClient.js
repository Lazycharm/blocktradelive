import { createClient } from "@supabase/supabase-js";
import { env } from "@/lib/app-params";

export const isSupabaseConfigured = Boolean(env.supabaseUrl && env.supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(env.supabaseUrl, env.supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;

if (!isSupabaseConfigured && typeof window !== "undefined") {
  console.warn("Supabase environment variables are missing. Running in local demo mode.");
}
