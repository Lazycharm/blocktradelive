import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  ShoppingCart,
  ListOrdered,
  ClipboardList,
  Wallet,
  MessageSquare,
  Globe,
  Code,
  Users,
  Layers,
  RotateCcw,
  Bell,
  Settings,
  LogOut,
  ChevronLeft,
  Shield,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/lib/AuthContext";

const navItems = [
  { label: "Overview", icon: LayoutDashboard, path: "/dashboard" },
  { label: "New Order", icon: ShoppingCart, path: "/dashboard/order" },
  { label: "Mass Order", icon: ListOrdered, path: "/dashboard/mass-order" },
  { label: "Orders", icon: ClipboardList, path: "/dashboard/orders" },
  { divider: true },
  { label: "Add Funds", icon: Wallet, path: "/dashboard/funds" },
  { label: "Services", icon: Globe, path: "/services" },
  { label: "Tickets", icon: MessageSquare, path: "/dashboard/tickets" },
  { divider: true },
  { label: "API Access", icon: Code, path: "/dashboard/api" },
  { label: "Affiliates", icon: Users, path: "/dashboard/affiliates" },
  { label: "Child Panel", icon: Layers, path: "/dashboard/child-panel" },
  { label: "Refunds", icon: RotateCcw, path: "/dashboard/refunds" },
  { label: "Updates", icon: Bell, path: "/dashboard/updates" },
  { divider: true },
  { label: "Settings", icon: Settings, path: "/dashboard/settings" },
  { divider: true },
  { label: "Admin Panel", icon: Shield, path: "/dashboard/admin", adminOnly: true },
];

export default function DashboardSidebar({ collapsed, onToggle, user }) {
  const location = useLocation();
  const { logout } = useAuth();

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 h-full bg-sidebar z-40 border-r border-sidebar-border flex flex-col transition-all duration-300",
        collapsed ? "w-[68px]" : "w-[240px]"
      )}
    >
      <div className="h-16 flex items-center justify-between px-4 border-b border-sidebar-border shrink-0">
        {!collapsed && <Link to="/" className="text-lg font-bold text-white">Blocktradelive</Link>}
        <button onClick={onToggle} className={cn("p-1.5 rounded-lg hover:bg-sidebar-accent text-sidebar-foreground", collapsed && "mx-auto")}>
          <ChevronLeft className={cn("w-4 h-4 transition-transform", collapsed && "rotate-180")} />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto py-3 px-2.5">
        {navItems.map((item, i) => {
          if (item.divider) return <div key={i} className="my-2 mx-2 h-px bg-sidebar-border" />;
          if (item.adminOnly && user?.role !== "admin") return null;

          const active = location.pathname === item.path;

          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors mb-0.5",
                active
                  ? "bg-sidebar-primary text-sidebar-primary-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                collapsed && "justify-center px-0"
              )}
            >
              <item.icon className="w-[18px] h-[18px] shrink-0" />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      <div className="p-2.5 border-t border-sidebar-border shrink-0">
        <button
          onClick={() => logout()}
          className={cn(
            "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent w-full transition-colors",
            collapsed && "justify-center px-0"
          )}
        >
          <LogOut className="w-[18px] h-[18px] shrink-0" />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
}