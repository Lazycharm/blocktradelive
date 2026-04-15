import { useState } from "react";
import { Outlet } from "react-router-dom";
import DashboardSidebar from "./dashboard/DashboardSidebar";
import DashboardHeader from "./dashboard/DashboardHeader";
import { cn } from "@/lib/utils";
import { useAuth } from "@/lib/AuthContext";

export default function DashboardLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-background">
      <div className="hidden lg:block">
        <DashboardSidebar collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} user={user} />
      </div>

      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
          <div className="relative">
            <DashboardSidebar collapsed={false} onToggle={() => setMobileOpen(false)} user={user} />
          </div>
        </div>
      )}

      <div className={cn("flex flex-col min-h-screen transition-all duration-300", collapsed ? "lg:ml-[68px]" : "lg:ml-[240px]")}>
        <DashboardHeader onMenuClick={() => setMobileOpen(true)} user={user} />
        <main className="flex-1 p-4 lg:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}