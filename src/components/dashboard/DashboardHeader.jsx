import { Menu, Bell } from "lucide-react";
import CurrencySelector from "../CurrencySelector";
import { Button } from "@/components/ui/button";

export default function DashboardHeader({ onMenuClick, user }) {
  return (
    <header className="h-16 bg-card border-b border-border flex items-center justify-between px-4 lg:px-6 shrink-0">
      <button onClick={onMenuClick} className="lg:hidden p-2 -ml-2 rounded-lg hover:bg-secondary" aria-label="Open menu">
        <Menu className="w-5 h-5 text-muted-foreground" />
      </button>
      
      <div className="hidden lg:block">
        <h2 className="text-sm font-medium text-muted-foreground">
          Welcome back, <span className="text-foreground font-semibold">{user?.full_name || "User"}</span>
        </h2>
      </div>
      
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary/10 text-primary">
          <span className="text-sm font-semibold">0.00</span>
          <span className="text-xs text-primary/60">Balance</span>
        </div>
        <CurrencySelector />
        <Button variant="ghost" size="icon" className="relative" aria-label="Notifications">
          <Bell className="w-4.5 h-4.5 text-muted-foreground" />
        </Button>
        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary">
          {user?.full_name?.[0] || "U"}
        </div>
      </div>
    </header>
  );
}