import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { clearPostAuthRedirect, setPostAuthRedirect } from "@/lib/app-params";
import { isSupabaseConfigured, supabase } from "@/lib/supabaseClient";
import { getCurrentProfile, upsertProfile } from "@/services/profiles";

const LOCAL_USERS_KEY = "blocktradelive_local_auth_users";
const LOCAL_SESSION_KEY = "blocktradelive_local_auth_session";
const AuthContext = createContext(null);

function readJson(key, fallback) {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
}

function removeKey(key) {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(key);
}

function normalizeUser(authUser, profile) {
  if (!authUser && !profile) return null;

  return {
    id: profile?.id || authUser?.id,
    email: profile?.email || authUser?.email || "",
    full_name:
      profile?.full_name ||
      authUser?.user_metadata?.full_name ||
      authUser?.user_metadata?.name ||
      authUser?.full_name ||
      authUser?.email?.split("@")[0] ||
      "User",
    role: profile?.role || authUser?.user_metadata?.role || authUser?.role || "user",
  };
}

function readLocalSession() {
  return readJson(LOCAL_SESSION_KEY, null);
}

function ensureLocalUsers() {
  const existing = readJson(LOCAL_USERS_KEY, null);
  if (existing && existing.length > 0) {
    return existing;
  }

  const seeded = [
    {
      id: "demo-admin",
      email: "admin@blocktradelive.local",
      password: "admin123",
      full_name: "Demo Admin",
      role: "admin",
      created_at: new Date().toISOString(),
    },
  ];

  writeJson(LOCAL_USERS_KEY, seeded);
  return seeded;
}

function readLocalUsers() {
  return ensureLocalUsers();
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoadingAuth, setIsLoadingAuth] = useState(true);
  const [isLoadingPublicSettings, setIsLoadingPublicSettings] = useState(true);
  const [authError, setAuthError] = useState(null);

  const applyAuthenticatedUser = async (authUser) => {
    if (!authUser) {
      setUser(null);
      setIsAuthenticated(false);
      return null;
    }

    const profile = isSupabaseConfigured ? await getCurrentProfile(authUser) : await upsertProfile(authUser);
    const nextUser = normalizeUser(authUser, profile);
    setUser(nextUser);
    setIsAuthenticated(true);
    return nextUser;
  };

  const checkAppState = async () => {
    setIsLoadingAuth(true);
    setIsLoadingPublicSettings(true);
    setAuthError(null);

    try {
      if (isSupabaseConfigured && supabase) {
        const { data, error } = await supabase.auth.getSession();
        if (error) throw error;

        if (data.session?.user) {
          await applyAuthenticatedUser(data.session.user);
        } else {
          setUser(null);
          setIsAuthenticated(false);
        }
      } else {
        const localUser = readLocalSession();
        if (localUser) {
          await applyAuthenticatedUser(localUser);
        } else {
          setUser(null);
          setIsAuthenticated(false);
        }
      }
    } catch (error) {
      console.error("Auth bootstrap failed:", error);
      setAuthError({
        type: "auth_required",
        message: error.message || "Authentication required",
      });
      setUser(null);
      setIsAuthenticated(false);
    } finally {
      setIsLoadingAuth(false);
      setIsLoadingPublicSettings(false);
    }
  };

  useEffect(() => {
    checkAppState();

    if (!isSupabaseConfigured || !supabase) {
      return undefined;
    }

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (session?.user) {
        await applyAuthenticatedUser(session.user);
        setAuthError(null);
      } else {
        setUser(null);
        setIsAuthenticated(false);
      }

      setIsLoadingAuth(false);
      setIsLoadingPublicSettings(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const signIn = async ({ email, password }) => {
    setAuthError(null);

    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      return applyAuthenticatedUser(data.user);
    }

    const users = readLocalUsers();
    const match = users.find(
      (item) => item.email.toLowerCase() === email.toLowerCase() && item.password === password
    );

    if (!match) {
      throw new Error("Invalid email or password.");
    }

    const localSession = {
      id: match.id,
      email: match.email,
      full_name: match.full_name,
      role: match.role || "user",
      user_metadata: {
        full_name: match.full_name,
        role: match.role || "user",
      },
    };

    writeJson(LOCAL_SESSION_KEY, localSession);
    return applyAuthenticatedUser(localSession);
  };

  const signUp = async ({ email, password, fullName }) => {
    setAuthError(null);

    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName,
            role: "user",
          },
        },
      });

      if (error) throw error;

      if (data.user) {
        await upsertProfile(data.user);
      }

      if (data.session?.user) {
        await applyAuthenticatedUser(data.session.user);
        return { needsEmailConfirmation: false };
      }

      return { needsEmailConfirmation: true };
    }

    const users = readLocalUsers();
    const exists = users.some((item) => item.email.toLowerCase() === email.toLowerCase());

    if (exists) {
      throw new Error("An account with this email already exists.");
    }

    const localUser = {
      id: typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      email,
      password,
      full_name: fullName,
      role: "user",
      created_at: new Date().toISOString(),
    };

    writeJson(LOCAL_USERS_KEY, [localUser, ...users]);

    const localSession = {
      id: localUser.id,
      email: localUser.email,
      full_name: localUser.full_name,
      role: localUser.role,
      user_metadata: {
        full_name: localUser.full_name,
        role: localUser.role,
      },
    };

    writeJson(LOCAL_SESSION_KEY, localSession);
    await applyAuthenticatedUser(localSession);
    return { needsEmailConfirmation: false };
  };

  const logout = async (shouldRedirect = true) => {
    setUser(null);
    setIsAuthenticated(false);
    setAuthError(null);
    clearPostAuthRedirect();

    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }

    removeKey(LOCAL_SESSION_KEY);

    if (shouldRedirect && typeof window !== "undefined") {
      window.location.assign("/");
    }
  };

  const navigateToLogin = (fromPath = typeof window !== "undefined" ? window.location.pathname : "/dashboard") => {
    setPostAuthRedirect(fromPath);
    if (typeof window !== "undefined") {
      window.location.assign("/auth");
    }
  };

  const value = useMemo(
    () => ({
      user,
      isAuthenticated,
      isLoadingAuth,
      isLoadingPublicSettings,
      authError,
      signIn,
      signUp,
      logout,
      navigateToLogin,
      checkAppState,
    }),
    [user, isAuthenticated, isLoadingAuth, isLoadingPublicSettings, authError]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
