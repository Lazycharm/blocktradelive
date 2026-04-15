import { supabase, isSupabaseConfigured } from "@/lib/supabaseClient";

const PROFILES_KEY = "blocktradelive_profiles";

function readProfiles() {
  if (typeof window === "undefined") return [];
  try {
    const stored = JSON.parse(window.localStorage.getItem(PROFILES_KEY) || "[]");
    return Array.isArray(stored) ? stored : [];
  } catch {
    return [];
  }
}

function writeProfiles(profiles) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(PROFILES_KEY, JSON.stringify(profiles));
}

function ensureLocalSeed() {
  const existing = readProfiles();
  if (existing.length > 0) return existing;

  const seeded = [
    {
      id: "demo-admin",
      email: "admin@blocktradelive.local",
      full_name: "Demo Admin",
      role: "admin",
      created_at: new Date().toISOString(),
    },
  ];

  writeProfiles(seeded);
  return seeded;
}

function buildProfile(authUser) {
  return {
    id: authUser.id,
    email: authUser.email || "",
    full_name:
      authUser.user_metadata?.full_name ||
      authUser.user_metadata?.name ||
      authUser.email?.split("@")[0] ||
      "User",
    role: authUser.user_metadata?.role || "user",
    created_at: new Date().toISOString(),
  };
}

export async function upsertProfile(authUser) {
  if (!authUser) return null;

  const profile = buildProfile(authUser);

  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from("profiles")
      .upsert(profile, { onConflict: "id" })
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  const profiles = ensureLocalSeed().filter((item) => item.id !== profile.id);
  const next = [profile, ...profiles];
  writeProfiles(next);
  return profile;
}

export async function getCurrentProfile(authUser) {
  if (!authUser) return null;

  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.from("profiles").select("*").eq("id", authUser.id).maybeSingle();

    if (error) throw error;
    if (data) return data;
    return upsertProfile(authUser);
  }

  const profiles = ensureLocalSeed();
  const existing = profiles.find((item) => item.id === authUser.id);
  return existing || upsertProfile(authUser);
}

export async function listProfiles() {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from("profiles")
      .select("id, email, full_name, role, created_at")
      .order("created_at", { ascending: false })
      .limit(100);

    if (error) throw error;
    return data || [];
  }

  return ensureLocalSeed().sort(
    (a, b) => new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime()
  );
}

export async function updateUserRole(userId, newRole) {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from("profiles")
      .update({ role: newRole })
      .eq("id", userId)
      .select()
      .single();
    if (error) throw error;
    return data;
  }

  const profiles = readProfiles();
  const updated = profiles.map((p) => (p.id === userId ? { ...p, role: newRole } : p));
  writeProfiles(updated);
  return updated.find((p) => p.id === userId);
}
