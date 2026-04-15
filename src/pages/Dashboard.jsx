import { Link } from "react-router-dom";
import { ShoppingCart, Wallet, ClipboardList, Globe, MessageSquare, TrendingUp, ArrowRight, Clock, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const quickActions = [
  { label: "New Order", icon: ShoppingCart, path: "/dashboard/order", color: "bg-primary text-primary-foreground" },
  { label: "Add Funds", icon: Wallet, path: "/dashboard/funds", color: "bg-emerald-500 text-white" },
  { label: "My Orders", icon: ClipboardList, path: "/dashboard/orders", color: "bg-violet-500 text-white" },
  { label: "Services", icon: Globe, path: "/services", color: "bg-orange-500 text-white" },
];

const recentOrders = [
  { id: "#48291", service: "Instagram Followers [Max 100K]", status: "completed", quantity: "5,000", date: "2 hours ago" },
  { id: "#48290", service: "TikTok Video Views [Max Unlimited]", status: "processing", quantity: "100,000", date: "5 hours ago" },
  { id: "#48289", service: "YouTube Likes [Non-Drop]", status: "pending", quantity: "1,000", date: "1 day ago" },
];

const statusConfig = {
  completed: { icon: CheckCircle2, color: "text-emerald-600 bg-emerald-50", label: "Completed" },
  processing: { icon: Loader2, color: "text-blue-600 bg-blue-50", label: "Processing" },
  pending: { icon: Clock, color: "text-amber-600 bg-amber-50", label: "Pending" },
};

export default function Dashboard() {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Wallet Balance", value: "AED 0.00", icon: Wallet, change: null },
          { label: "Total Orders", value: "0", icon: ClipboardList, change: null },
          { label: "Active Orders", value: "0", icon: TrendingUp, change: null },
          { label: "Open Tickets", value: "0", icon: MessageSquare, change: null },
        ].map((stat) => (
          <div key={stat.label} className="bg-card rounded-xl border border-border p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                <stat.icon className="w-4 h-4 text-primary" />
              </div>
            </div>
            <div className="text-2xl font-bold text-foreground">{stat.value}</div>
            <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">Quick Actions</h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {quickActions.map((action) => (
            <Link key={action.label} to={action.path}
              className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border hover:shadow-md transition-shadow group">
              <div className={`w-10 h-10 rounded-lg ${action.color} flex items-center justify-center`}>
                <action.icon className="w-5 h-5" />
              </div>
              <div>
                <div className="font-semibold text-foreground text-sm">{action.label}</div>
                <ArrowRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors mt-0.5" />
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Orders */}
      <div className="bg-card rounded-xl border border-border">
        <div className="flex items-center justify-between p-5 border-b border-border">
          <h3 className="font-semibold text-foreground">Recent Orders</h3>
          <Link to="/dashboard/orders" className="text-sm text-primary hover:underline">View all</Link>
        </div>
        
        <div className="divide-y divide-border">
          {recentOrders.length === 0 ? (
            <div className="p-12 text-center">
              <ClipboardList className="w-10 h-10 text-muted-foreground/30 mx-auto mb-3" />
              <p className="text-sm text-muted-foreground">No orders yet. Place your first order!</p>
              <Link to="/dashboard/order">
                <Button size="sm" className="mt-4">New Order</Button>
              </Link>
            </div>
          ) : (
            recentOrders.map((order) => {
              const config = statusConfig[order.status];
              return (
                <div key={order.id} className="flex items-center justify-between p-4 px-5 hover:bg-secondary/50 transition-colors">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono text-muted-foreground">{order.id}</span>
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${config.color}`}>
                        <config.icon className="w-3 h-3" />
                        {config.label}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-foreground mt-0.5 truncate">{order.service}</p>
                  </div>
                  <div className="text-right shrink-0 ml-4">
                    <div className="text-sm font-semibold text-foreground">{order.quantity}</div>
                    <div className="text-xs text-muted-foreground">{order.date}</div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}