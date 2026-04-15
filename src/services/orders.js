import { supabase, isSupabaseConfigured } from "@/lib/supabaseClient";

const ORDERS_KEY = "blocktradelive_orders";

function readLocalOrders() {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(window.localStorage.getItem(ORDERS_KEY) || "[]");
  } catch {
    return [];
  }
}

function writeLocalOrders(orders) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
}

function sortNewestFirst(items) {
  return [...items].sort(
    (a, b) => new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime()
  );
}

export async function listOrders(userId, { isAdmin = false } = {}) {
  if (isSupabaseConfigured && supabase) {
    let query = supabase.from("orders").select("*").order("created_at", { ascending: false }).limit(100);

    if (userId && !isAdmin) {
      query = query.eq("user_id", userId);
    }

    const { data, error } = await query;
    if (error) throw error;
    return data || [];
  }

  const localOrders = readLocalOrders();
  const filtered = isAdmin || !userId ? localOrders : localOrders.filter((order) => order.user_id === userId);
  return sortNewestFirst(filtered);
}

export async function createOrder(payload, user) {
  const record = {
    id: typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    user_id: user?.id || "guest",
    created_at: new Date().toISOString(),
    ...payload,
  };

  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.from("orders").insert(record).select().single();
    if (error) throw error;
    return data;
  }

  const orders = [record, ...readLocalOrders()];
  writeLocalOrders(orders);
  return record;
}

export async function countOrders(userId, options = {}) {
  const orders = await listOrders(userId, options);
  return orders.length;
}

export async function updateOrderStatus(orderId, newStatus) {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from("orders")
      .update({ status: newStatus })
      .eq("id", orderId)
      .select()
      .single();
    if (error) throw error;
    return data;
  }

  const orders = readLocalOrders();
  const updated = orders.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o));
  writeLocalOrders(updated);
  return updated.find((o) => o.id === orderId);
}
