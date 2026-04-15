import { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";
import {
  Users, ShoppingCart, Shield, Search, RefreshCw,
  Settings, LayoutDashboard, CheckCircle, Clock, XCircle,
  AlertCircle, Globe, Save, Activity, DollarSign, Filter,
  UserCheck, UserX, BarChart3, Wrench, Database, Package,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { useAuth } from "@/lib/AuthContext";
import { listOrders, updateOrderStatus } from "@/services/orders";
import { listProfiles, updateUserRole } from "@/services/profiles";
import { loadSettings, saveSettings } from "@/services/settings";

const STATUS_CONFIG = {
  pending:    { label: "Pending",    color: "text-amber-500",   bg: "bg-amber-500/10",   icon: Clock },
  processing: { label: "Processing", color: "text-blue-500",    bg: "bg-blue-500/10",    icon: Activity },
  completed:  { label: "Completed",  color: "text-emerald-500", bg: "bg-emerald-500/10", icon: CheckCircle },
  cancelled:  { label: "Cancelled",  color: "text-red-500",     bg: "bg-red-500/10",     icon: XCircle },
  refunded:   { label: "Refunded",   color: "text-violet-500",  bg: "bg-violet-500/10",  icon: AlertCircle },
};

const fadeUp = { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } } };
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } };

export default function AdminPanel() {
  const { user: me } = useAuth();
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const [orderSearch, setOrderSearch] = useState("");
  const [orderStatusFilter, setOrderStatusFilter] = useState("all");
  const [updatingOrder, setUpdatingOrder] = useState(null);

  const [userSearch, setUserSearch] = useState("");
  const [updatingUser, setUpdatingUser] = useState(null);

  const [settings, setSettings] = useState(loadSettings());
  const [settingsSaved, setSettingsSaved] = useState(false);

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [loadedUsers, loadedOrders] = await Promise.all([
        listProfiles(),
        listOrders(null, { isAdmin: true }),
      ]);
      setUsers(loadedUsers);
      setOrders(loadedOrders);
    } catch (err) {
      console.error("Failed to load admin data:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (me?.role === "admin") loadAll();
    else setLoading(false);
  }, [me?.id, me?.role, loadAll]);

  if (me && me.role !== "admin") {
    return (
      <div className="max-w-xl mx-auto mt-20 text-center">
        <Shield className="w-16 h-16 text-muted-foreground/20 mx-auto mb-4" />
        <h2 className="text-xl font-bold text-foreground mb-2">Access Denied</h2>
        <p className="text-muted-foreground">You don't have permission to view this page.</p>
      </div>
    );
  }

  // Derived stats
  const totalRevenue = orders.reduce((sum, o) => sum + (Number(o.cost_aed) || 0), 0);
  const statusCounts = Object.keys(STATUS_CONFIG).reduce((acc, s) => {
    acc[s] = orders.filter((o) => o.status === s).length;
    return acc;
  }, {});

  const overviewStats = [
    { label: "Total Users",    value: users.length,                                    icon: Users,        color: "text-primary",      bg: "bg-primary/10"      },
    { label: "Admin Users",    value: users.filter((u) => u.role === "admin").length,  icon: Shield,       color: "text-violet-500",   bg: "bg-violet-500/10"   },
    { label: "Total Revenue",  value: `AED ${totalRevenue.toFixed(2)}`,               icon: DollarSign,   color: "text-emerald-500",  bg: "bg-emerald-500/10"  },
    { label: "Total Orders",   value: orders.length,                                   icon: ShoppingCart, color: "text-amber-500",    bg: "bg-amber-500/10"    },
  ];

  const filteredOrders = orders.filter((o) => {
    const q = orderSearch.toLowerCase();
    const matchSearch = !q || o.service_name?.toLowerCase().includes(q) || o.link?.toLowerCase().includes(q) || o.platform?.toLowerCase().includes(q);
    const matchStatus = orderStatusFilter === "all" || o.status === orderStatusFilter;
    return matchSearch && matchStatus;
  });

  const filteredUsers = users.filter((u) => {
    const q = userSearch.toLowerCase();
    return !q || u.full_name?.toLowerCase().includes(q) || u.email?.toLowerCase().includes(q);
  });

  const handleOrderStatus = async (orderId, newStatus) => {
    setUpdatingOrder(orderId);
    try {
      await updateOrderStatus(orderId, newStatus);
      setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o)));
    } catch (err) {
      console.error("Failed to update order:", err);
    } finally {
      setUpdatingOrder(null);
    }
  };

  const handleRoleToggle = async (userId, currentRole) => {
    if (userId === me?.id) return;
    const newRole = currentRole === "admin" ? "user" : "admin";
    setUpdatingUser(userId);
    try {
      await updateUserRole(userId, newRole);
      setUsers((prev) => prev.map((u) => (u.id === userId ? { ...u, role: newRole } : u)));
    } catch (err) {
      console.error("Failed to update role:", err);
    } finally {
      setUpdatingUser(null);
    }
  };

  const handleSaveSettings = () => {
    saveSettings(settings);
    setSettingsSaved(true);
    setTimeout(() => setSettingsSaved(false), 2200);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Admin Panel</h1>
          <p className="text-sm text-muted-foreground mt-1">Full platform control & management</p>
        </div>
        <Button variant="outline" size="sm" onClick={loadAll} disabled={loading} className="gap-2">
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
          Refresh
        </Button>
      </div>

      <Tabs defaultValue="overview" className="space-y-5">
        <TabsList className="grid grid-cols-4 w-full max-w-md">
          <TabsTrigger value="overview"  className="gap-1.5 text-xs"><LayoutDashboard className="w-3.5 h-3.5" />Overview</TabsTrigger>
          <TabsTrigger value="orders"    className="gap-1.5 text-xs"><ShoppingCart    className="w-3.5 h-3.5" />Orders</TabsTrigger>
          <TabsTrigger value="users"     className="gap-1.5 text-xs"><Users           className="w-3.5 h-3.5" />Users</TabsTrigger>
          <TabsTrigger value="settings"  className="gap-1.5 text-xs"><Settings        className="w-3.5 h-3.5" />Settings</TabsTrigger>
        </TabsList>

        {/* ── OVERVIEW ── */}
        <TabsContent value="overview" className="space-y-5">
          <motion.div variants={stagger} initial="hidden" animate="show" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {overviewStats.map((s) => (
              <motion.div variants={fadeUp} key={s.label} className="bg-card rounded-xl border border-border p-5">
                <div className={`w-9 h-9 rounded-lg ${s.bg} flex items-center justify-center mb-3`}>
                  <s.icon className={`w-4 h-4 ${s.color}`} />
                </div>
                <div className="text-2xl font-bold text-foreground">{s.value}</div>
                <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* Status breakdown */}
          <motion.div variants={fadeUp} initial="hidden" animate="show" className="bg-card rounded-xl border border-border p-5">
            <div className="flex items-center gap-2 mb-4">
              <BarChart3 className="w-4 h-4 text-primary" />
              <h3 className="font-semibold text-foreground">Order Status Breakdown</h3>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {Object.entries(STATUS_CONFIG).map(([key, cfg]) => (
                <div key={key} className={`rounded-lg ${cfg.bg} p-3 text-center`}>
                  <cfg.icon className={`w-4 h-4 ${cfg.color} mx-auto mb-1`} />
                  <div className={`text-xl font-bold ${cfg.color}`}>{statusCounts[key]}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{cfg.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Recent 5 orders */}
          <motion.div variants={fadeUp} initial="hidden" animate="show" className="bg-card rounded-xl border border-border overflow-hidden">
            <div className="px-5 py-4 border-b border-border flex items-center gap-2">
              <Package className="w-4 h-4 text-primary" />
              <h3 className="font-semibold text-foreground">Recent Orders</h3>
              <span className="ml-auto text-xs text-muted-foreground">Last 5</span>
            </div>
            <div className="divide-y divide-border">
              {orders.slice(0, 5).map((o) => {
                const cfg = STATUS_CONFIG[o.status] || STATUS_CONFIG.pending;
                return (
                  <div key={o.id} className="px-5 py-3 flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">{o.service_name}</p>
                      <p className="text-xs text-muted-foreground truncate">{o.link}</p>
                    </div>
                    <div className="shrink-0 flex items-center gap-3">
                      <span className="text-sm font-semibold text-foreground">AED {Number(o.cost_aed).toFixed(2)}</span>
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${cfg.bg} ${cfg.color}`}>{cfg.label}</span>
                    </div>
                  </div>
                );
              })}
              {orders.length === 0 && (
                <div className="p-8 text-center text-sm text-muted-foreground">No orders yet</div>
              )}
            </div>
          </motion.div>
        </TabsContent>

        {/* ── ORDERS ── */}
        <TabsContent value="orders">
          <div className="bg-card rounded-xl border border-border overflow-hidden">
            <div className="flex flex-wrap items-center gap-3 p-5 border-b border-border">
              <div className="relative flex-1 min-w-[160px]">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
                <Input
                  placeholder="Search service, link, platform…"
                  value={orderSearch}
                  onChange={(e) => setOrderSearch(e.target.value)}
                  className="pl-8 h-8 bg-background text-sm"
                />
              </div>
              <div className="flex items-center gap-2">
                <Filter className="w-3.5 h-3.5 text-muted-foreground" />
                <Select value={orderStatusFilter} onValueChange={setOrderStatusFilter}>
                  <SelectTrigger className="h-8 w-36 text-xs bg-background">
                    <SelectValue placeholder="All statuses" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    {Object.entries(STATUS_CONFIG).map(([key, cfg]) => (
                      <SelectItem key={key} value={key}>{cfg.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <span className="text-xs text-muted-foreground ml-auto">{filteredOrders.length} orders</span>
            </div>

            {loading ? (
              <div className="p-12 text-center"><RefreshCw className="w-8 h-8 text-primary animate-spin mx-auto" /></div>
            ) : filteredOrders.length === 0 ? (
              <div className="p-12 text-center">
                <ShoppingCart className="w-10 h-10 text-muted-foreground/20 mx-auto mb-3" />
                <p className="text-sm text-muted-foreground">No orders found</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border bg-muted/30">
                      {["Service / Link", "Platform", "Qty", "Cost", "Status", "Date"].map((h) => (
                        <th key={h} className="text-left px-4 py-2.5 text-[11px] font-semibold text-muted-foreground uppercase tracking-wide whitespace-nowrap">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {filteredOrders.map((o) => {
                      const cfg = STATUS_CONFIG[o.status] || STATUS_CONFIG.pending;
                      return (
                        <tr key={o.id} className="hover:bg-secondary/20 transition-colors">
                          <td className="px-4 py-3 max-w-[200px]">
                            <p className="font-medium text-foreground truncate">{o.service_name}</p>
                            <p className="text-xs text-muted-foreground truncate">{o.link}</p>
                          </td>
                          <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">{o.platform || "—"}</td>
                          <td className="px-4 py-3 text-muted-foreground">{o.quantity?.toLocaleString()}</td>
                          <td className="px-4 py-3 font-medium text-foreground whitespace-nowrap">AED {Number(o.cost_aed).toFixed(2)}</td>
                          <td className="px-4 py-3">
                            <Select
                              value={o.status}
                              onValueChange={(val) => handleOrderStatus(o.id, val)}
                              disabled={updatingOrder === o.id}
                            >
                              <SelectTrigger className={`h-7 w-32 text-xs border-0 ${cfg.bg} ${cfg.color} font-medium`}>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                {Object.entries(STATUS_CONFIG).map(([key, c]) => (
                                  <SelectItem key={key} value={key} className="text-xs">{c.label}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </td>
                          <td className="px-4 py-3 text-xs text-muted-foreground whitespace-nowrap">
                            {new Date(o.created_at).toLocaleDateString()}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </TabsContent>

        {/* ── USERS ── */}
        <TabsContent value="users">
          <div className="bg-card rounded-xl border border-border overflow-hidden">
            <div className="flex items-center gap-3 p-5 border-b border-border">
              <div className="relative flex-1 max-w-xs">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
                <Input
                  placeholder="Search users…"
                  value={userSearch}
                  onChange={(e) => setUserSearch(e.target.value)}
                  className="pl-8 h-8 bg-background text-sm"
                />
              </div>
              <span className="text-xs text-muted-foreground ml-auto">{filteredUsers.length} users</span>
            </div>

            {loading ? (
              <div className="p-12 text-center"><RefreshCw className="w-8 h-8 text-primary animate-spin mx-auto" /></div>
            ) : filteredUsers.length === 0 ? (
              <div className="p-12 text-center">
                <Users className="w-10 h-10 text-muted-foreground/20 mx-auto mb-3" />
                <p className="text-sm text-muted-foreground">No users found</p>
              </div>
            ) : (
              <div className="divide-y divide-border">
                <div className="grid grid-cols-5 px-5 py-2.5 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                  <span className="col-span-2">Name / Email</span>
                  <span>Role</span>
                  <span>Joined</span>
                  <span>Actions</span>
                </div>
                {filteredUsers.map((u) => {
                  const isSelf    = u.id === me?.id;
                  const isAdmin   = u.role === "admin";
                  const isUpdating = updatingUser === u.id;
                  return (
                    <div key={u.id} className="grid grid-cols-5 px-5 py-3.5 hover:bg-secondary/30 transition-colors items-center">
                      <div className="col-span-2 flex items-center gap-2.5 min-w-0">
                        <div className="w-7 h-7 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary shrink-0">
                          {u.full_name?.[0]?.toUpperCase() || "?"}
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-foreground truncate">{u.full_name || "—"}</p>
                          <p className="text-xs text-muted-foreground truncate">{u.email}</p>
                        </div>
                      </div>
                      <div>
                        <Badge variant={isAdmin ? "default" : "secondary"} className="text-xs">{u.role || "user"}</Badge>
                      </div>
                      <div className="text-xs text-muted-foreground">{new Date(u.created_at).toLocaleDateString()}</div>
                      <div>
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={isSelf || isUpdating}
                          onClick={() => handleRoleToggle(u.id, u.role)}
                          title={isSelf ? "Cannot change your own role" : isAdmin ? "Demote to User" : "Promote to Admin"}
                          className={`h-7 text-xs gap-1.5 ${isSelf ? "opacity-40 cursor-not-allowed" : ""} ${isAdmin ? "border-red-500/30 text-red-500 hover:bg-red-500/10" : "border-emerald-500/30 text-emerald-500 hover:bg-emerald-500/10"}`}
                        >
                          {isUpdating ? (
                            <RefreshCw className="w-3 h-3 animate-spin" />
                          ) : isAdmin ? (
                            <><UserX className="w-3 h-3" />Demote</>
                          ) : (
                            <><UserCheck className="w-3 h-3" />Promote</>
                          )}
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </TabsContent>

        {/* ── SETTINGS ── */}
        <TabsContent value="settings" className="space-y-5">
          {/* Platform Info */}
          <div className="bg-card rounded-xl border border-border p-5 space-y-4">
            <div className="flex items-center gap-2 mb-1">
              <Globe className="w-4 h-4 text-primary" />
              <h3 className="font-semibold text-foreground">Platform Info</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">Site Name</label>
                <Input
                  value={settings.siteName}
                  onChange={(e) => setSettings((s) => ({ ...s, siteName: e.target.value }))}
                  className="bg-background"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">Support Email</label>
                <Input
                  type="email"
                  value={settings.supportEmail}
                  onChange={(e) => setSettings((s) => ({ ...s, supportEmail: e.target.value }))}
                  className="bg-background"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">Default Currency</label>
                <Select value={settings.defaultCurrency} onValueChange={(val) => setSettings((s) => ({ ...s, defaultCurrency: val }))}>
                  <SelectTrigger className="bg-background"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {["AED", "USD", "EUR", "GBP", "SAR"].map((c) => (
                      <SelectItem key={c} value={c}>{c}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Maintenance & Announcements */}
          <div className="bg-card rounded-xl border border-border p-5 space-y-1">
            <div className="flex items-center gap-2 mb-3">
              <Wrench className="w-4 h-4 text-amber-500" />
              <h3 className="font-semibold text-foreground">Maintenance & Announcements</h3>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-border">
              <div>
                <p className="text-sm font-medium text-foreground">Maintenance Mode</p>
                <p className="text-xs text-muted-foreground mt-0.5">Show a maintenance banner to all visitors</p>
              </div>
              <Switch
                checked={settings.maintenanceMode}
                onCheckedChange={(val) => setSettings((s) => ({ ...s, maintenanceMode: val }))}
              />
            </div>
            <div className="flex items-center justify-between py-3 border-b border-border">
              <div>
                <p className="text-sm font-medium text-foreground">Announcement Banner</p>
                <p className="text-xs text-muted-foreground mt-0.5">Show a dismissible top-of-site banner</p>
              </div>
              <Switch
                checked={settings.announcementEnabled}
                onCheckedChange={(val) => setSettings((s) => ({ ...s, announcementEnabled: val }))}
              />
            </div>
            {settings.announcementEnabled && (
              <div className="pt-3 space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">Announcement Text</label>
                <Textarea
                  value={settings.announcementText}
                  onChange={(e) => setSettings((s) => ({ ...s, announcementText: e.target.value }))}
                  placeholder="e.g. 🚀 New services added! Check out our latest Instagram packages."
                  rows={3}
                  className="bg-background text-sm resize-none"
                />
              </div>
            )}
          </div>

          {/* Provider API */}
          <div className="bg-card rounded-xl border border-border p-5 space-y-4">
            <div className="flex items-center gap-2 mb-1">
              <Database className="w-4 h-4 text-violet-500" />
              <h3 className="font-semibold text-foreground">SMM Provider API</h3>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Provider API Key</label>
              <Input
                type="password"
                value={settings.providerApiKey}
                onChange={(e) => setSettings((s) => ({ ...s, providerApiKey: e.target.value }))}
                placeholder="sk-••••••••••••••••"
                className="bg-background font-mono text-sm"
              />
              <p className="text-xs text-muted-foreground">Used to submit orders automatically to your SMM provider backend.</p>
            </div>
          </div>

          {/* Save */}
          <Button onClick={handleSaveSettings} className="gap-2 w-full sm:w-auto">
            {settingsSaved ? (
              <><CheckCircle className="w-4 h-4" />Saved!</>
            ) : (
              <><Save className="w-4 h-4" />Save Settings</>
            )}
          </Button>
        </TabsContent>
      </Tabs>
    </div>
  );
}