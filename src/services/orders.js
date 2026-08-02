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

// Real fulfillment: an admin calls this after manually verifying payment
// (this app has no automated payment gateway - same manual-handoff pattern
// as CashLink/SoftPoint). Places the real order with the SMM provider via
// a server-side function (the API key can't live in the browser), then
// records the result. On failure, the order stays in its current status
// with the error recorded, rather than silently flipping to "processing".
export async function approveAndFulfillOrder(order) {
  const resp = await fetch("/.netlify/functions/smm-add-order", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      service: order.service_id,
      link: order.link,
      quantity: order.quantity,
    }),
  });
  const result = await resp.json();

  if (!resp.ok || result.error) {
    const errorMsg = result.error || `Fulfillment request failed (${resp.status})`;
    if (isSupabaseConfigured && supabase) {
      await supabase.from("orders").update({ fulfillment_error: errorMsg }).eq("id", order.id);
    }
    throw new Error(errorMsg);
  }

  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from("orders")
      .update({
        status: "processing",
        smm_order_id: result.smm_order_id,
        fulfillment_error: null,
        approved_at: new Date().toISOString(),
      })
      .eq("id", order.id)
      .select()
      .single();
    if (error) throw error;
    return data;
  }

  const orders = readLocalOrders();
  const updated = orders.map((o) =>
    o.id === order.id
      ? { ...o, status: "processing", smm_order_id: result.smm_order_id, fulfillment_error: null, approved_at: new Date().toISOString() }
      : o
  );
  writeLocalOrders(updated);
  return updated.find((o) => o.id === order.id);
}

// Pulls real status from the SMM provider for an already-placed order and
// maps it onto this app's status vocabulary.
export async function syncOrderStatus(order) {
  if (!order.smm_order_id) throw new Error("Order has not been fulfilled yet");

  const resp = await fetch("/.netlify/functions/smm-order-status", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ smm_order_id: order.smm_order_id }),
  });
  const result = await resp.json();
  if (!resp.ok || result.error) {
    throw new Error(result.error || `Status check failed (${resp.status})`);
  }

  const providerStatus = String(result.status || "").toLowerCase();
  const mapped = providerStatus === "completed" ? "completed"
    : providerStatus === "canceled" || providerStatus === "cancelled" ? "cancelled"
    : "processing";

  return updateOrderStatus(order.id, mapped);
}
