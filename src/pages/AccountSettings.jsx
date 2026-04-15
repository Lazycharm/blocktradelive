import { Input } from "@/components/ui/input";
import { useAuth } from "@/lib/AuthContext";

export default function AccountSettings() {
  const { user } = useAuth();

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-foreground mb-6">Account Settings</h1>

      <div className="bg-card rounded-xl border border-border p-6">
        <div className="flex items-center gap-4 mb-6 pb-6 border-b border-border">
          <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center text-xl font-bold text-primary">
            {user?.full_name?.[0] || "U"}
          </div>
          <div>
            <h3 className="font-semibold text-foreground">{user?.full_name || "User"}</h3>
            <p className="text-sm text-muted-foreground">{user?.email || ""}</p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 block">Full Name</label>
            <Input value={user?.full_name || ""} readOnly className="bg-background" />
          </div>
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 block">Email</label>
            <Input value={user?.email || ""} readOnly className="bg-background" />
          </div>
        </div>
      </div>
    </div>
  );
}