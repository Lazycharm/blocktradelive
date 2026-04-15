const isBrowser = typeof window !== "undefined";
const REDIRECT_KEY = "blocktradelive_post_auth_redirect";

export const env = {
  appName: import.meta.env.VITE_APP_NAME || "Blocktradelive",
  supabaseUrl: import.meta.env.VITE_SUPABASE_URL || "",
  supabaseAnonKey: import.meta.env.VITE_SUPABASE_ANON_KEY || "",
};

export function setPostAuthRedirect(pathname = "/dashboard") {
  if (!isBrowser) return;
  window.localStorage.setItem(REDIRECT_KEY, pathname);
}

export function getPostAuthRedirect() {
  if (!isBrowser) return "/dashboard";
  return window.localStorage.getItem(REDIRECT_KEY) || "/dashboard";
}

export function clearPostAuthRedirect() {
  if (!isBrowser) return;
  window.localStorage.removeItem(REDIRECT_KEY);
}
