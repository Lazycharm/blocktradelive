import { Users, Copy, Link2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function Affiliates() {
  const refLink = "https://5smm.com/?ref=your-id";
  
  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold text-foreground mb-6">Affiliate Program</h1>
      
      <div className="grid sm:grid-cols-3 gap-4 mb-6">
        {[
          { label: "Total Referrals", value: "0" },
          { label: "Commission Earned", value: "$0.00" },
          { label: "Commission Rate", value: "5%" },
        ].map((s) => (
          <div key={s.label} className="bg-card rounded-xl border border-border p-5">
            <div className="text-2xl font-bold text-foreground">{s.value}</div>
            <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
          </div>
        ))}
      </div>
      
      <div className="bg-card rounded-xl border border-border p-6">
        <h3 className="font-semibold text-foreground mb-4">Your Referral Link</h3>
        <div className="flex items-center gap-2 p-3 rounded-lg bg-secondary">
          <Link2 className="w-4 h-4 text-muted-foreground shrink-0" />
          <span className="flex-1 text-sm text-foreground truncate">{refLink}</span>
          <Button size="sm" variant="ghost" onClick={() => { navigator.clipboard.writeText(refLink); toast.success("Link copied!"); }}>
            <Copy className="w-3.5 h-3.5" />
          </Button>
        </div>
        <p className="text-sm text-muted-foreground mt-4">
          Share your referral link and earn a commission on every purchase made by users who sign up through it.
        </p>
      </div>
    </div>
  );
}