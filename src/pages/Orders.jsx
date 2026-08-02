import { useEffect, useState } from "react";
import { Search, Clock, CheckCircle2, Loader2, XCircle, RotateCcw, RefreshCw, Zap } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/AuthContext";
import { getSavedCurrency, formatPrice } from "../lib/currency";
import { listOrders, approveAndFulfillOrder, syncOrderStatus } from "@/services/orders";

const statusConfig = {
  pending: { icon: Clock, color: "text-amber-600 bg-amber-50", label: "Pending" },
  processing: { icon: Loader2, color: "text-blue-600 bg-blue-50", label: "Processing" },
  completed: { icon: CheckCircle2, color: "text-emerald-600 bg-emerald-50", label: "Completed" },
  cancelled: { icon: XCircle, color: "text-red-600 bg-red-50", label: "Cancelled" },
  refunded: { icon: RotateCcw, color: "text-violet-600 bg-violet-50", label: "Refunded" },
};

const STATUSES = ["all", "pending", "processing", "completed", "cancelled", "refunded"];

export default function Orders() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [currency, setCurrency] = useState(() => getSavedCurrency());
  const [actioningId, setActioningId] = useState(null);
  const [actionError, setActionError] = useState({});
  const isAdmin = user?.role === "admin";

  useEffect(() => {
    const handler = (e) => setCurrency(e.detail);
    window.addEventListener("currencyChange", handler);
    return () => window.removeEventListener("currencyChange", handler);
  }, []);

  const fetchOrders = async () => {
    setLoading(true);

    try {
      const data = await listOrders(user?.id, { isAdmin: user?.role === "admin" });
      setOrders(data);
    } catch (error) {
      console.error("Failed to load orders:", error);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [user?.id, user?.role]);

  const handleApprove = async (order) => {
    setActioningId(order.id);
    setActionError((prev) => ({ ...prev, [order.id]: null }));
    try {
      await approveAndFulfillOrder(order);
      await fetchOrders();
    } catch (err) {
      setActionError((prev) => ({ ...prev, [order.id]: err.message }));
    } finally {
      setActioningId(null);
    }
  };

  const handleSync = async (order) => {
    setActioningId(order.id);
    setActionError((prev) => ({ ...prev, [order.id]: null }));
    try {
      await syncOrderStatus(order);
      await fetchOrders();
    } catch (err) {
      setActionError((prev) => ({ ...prev, [order.id]: err.message }));
    } finally {
      setActioningId(null);
    }
  };

  const filtered = orders.filter((o) => {
    const matchStatus = statusFilter === "all" || o.status === statusFilter;
    const matchSearch =
      !search ||
      o.service_name?.toLowerCase().includes(search.toLowerCase()) ||
      o.transaction_ref?.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-foreground">My Orders</h1>
        <Button variant="outline" size="sm" onClick={fetchOrders} className="gap-2">
          <RefreshCw className="w-3.5 h-3.5" /> Refresh
        </Button>
      </div>

      <div className="relative mb-4">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search by service name or transaction ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10 h-11 rounded-xl bg-card"
        />
      </div>

      <div className="flex gap-2 flex-wrap mb-5">
        {STATUSES.map((s) => (
          <button
            key={s}
            onClick={() => setStatusFilter(s)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors ${
              statusFilter === s
                ? "bg-primary text-primary-foreground"
                : "bg-card border border-border text-muted-foreground hover:bg-secondary"
            }`}
          >
            {s === "all" ? "All Orders" : s}
          </button>
        ))}
      </div>

      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="px-5 py-3 border-b border-border bg-secondary/30 text-xs font-medium text-muted-foreground">
          {filtered.length} order{filtered.length !== 1 ? "s" : ""}
        </div>

        {loading ? (
          <div className="p-12 text-center">
            <Loader2 className="w-8 h-8 text-muted-foreground/40 mx-auto animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-12 text-center">
            <Clock className="w-10 h-10 text-muted-foreground/30 mx-auto mb-3" />
            <p className="text-sm text-muted-foreground">No orders found. Place your first order!</p>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {filtered.map((order) => {
              const config = statusConfig[order.status] || statusConfig.pending;
              const Icon = config.icon;

              return (
                <div key={order.id} className="flex items-center justify-between p-4 px-5 hover:bg-secondary/30 transition-colors gap-4">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <span className="text-xs font-mono text-muted-foreground">{order.transaction_ref || order.id?.slice(0, 8)}</span>
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${config.color}`}>
                        <Icon className="w-3 h-3" />
                        {config.label}
                      </span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-secondary text-muted-foreground capitalize">{order.platform}</span>
                    </div>
                    <p className="text-sm font-medium text-foreground truncate">{order.service_name}</p>
                    <p className="text-xs text-muted-foreground mt-0.5 truncate">{order.link}</p>
                    {order.smm_order_id && (
                      <p className="text-xs text-muted-foreground mt-0.5">Provider order #{order.smm_order_id}</p>
                    )}
                    {actionError[order.id] && (
                      <p className="text-xs text-destructive mt-1">{actionError[order.id]}</p>
                    )}
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-sm font-bold text-foreground">{formatPrice(order.cost_aed, currency)}</div>
                    <div className="text-xs text-muted-foreground">{parseInt(order.quantity || 0).toLocaleString()} units</div>
                    <div className="text-xs text-muted-foreground capitalize mb-2">{order.payment_method}</div>
                    {isAdmin && order.status === "pending" && (
                      <Button
                        size="sm"
                        className="h-7 text-xs gap-1"
                        disabled={actioningId === order.id}
                        onClick={() => handleApprove(order)}
                      >
                        {actioningId === order.id ? <Loader2 className="w-3 h-3 animate-spin" /> : <Zap className="w-3 h-3" />}
                        Approve & Fulfill
                      </Button>
                    )}
                    {isAdmin && order.status === "processing" && order.smm_order_id && (
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-7 text-xs gap-1"
                        disabled={actioningId === order.id}
                        onClick={() => handleSync(order)}
                      >
                        {actioningId === order.id ? <Loader2 className="w-3 h-3 animate-spin" /> : <RefreshCw className="w-3 h-3" />}
                        Sync Status
                      </Button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}