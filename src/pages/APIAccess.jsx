import { Code, Copy, ExternalLink, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useAuth } from "@/lib/AuthContext";

export default function APIAccess() {
  const { user } = useAuth();
  const apiKey = user ? `gl_public_${String(user.id).slice(0, 8)}` : "Sign in to generate a scoped key";

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold text-foreground mb-6">API Access</h1>

      <div className="bg-card rounded-xl border border-border p-6 mb-5">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <Code className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Scoped API Token</h3>
            <p className="text-xs text-muted-foreground">Use a public token for client calls and keep private secrets server-side.</p>
          </div>
        </div>

        <div className="flex items-center gap-2 p-3 rounded-lg bg-secondary font-mono text-sm">
          <span className="flex-1 text-foreground truncate">{apiKey}</span>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => {
              navigator.clipboard.writeText(apiKey);
              toast.success("API token copied!");
            }}
          >
            <Copy className="w-3.5 h-3.5" />
          </Button>
        </div>

        <div className="mt-4 flex items-start gap-2 text-xs text-muted-foreground">
          <Shield className="w-4 h-4 mt-0.5 text-emerald-600" />
          <p>For production, issue private API keys from Netlify Functions or Supabase Edge Functions instead of exposing them in the browser.</p>
        </div>
      </div>

      <div className="bg-card rounded-xl border border-border p-6">
        <h3 className="font-semibold text-foreground mb-4">Quick Start</h3>
        <div className="space-y-3">
          <div className="p-4 rounded-lg bg-navy text-white font-mono text-sm overflow-x-auto">
            <pre>{`POST /api/orders
Content-Type: application/json
Authorization: Bearer YOUR_PUBLIC_TOKEN

{
  "service": "14304",
  "link": "https://instagram.com/p/...",
  "quantity": 1000
}`}</pre>
          </div>
        </div>
        <div className="mt-4 flex items-center gap-2 text-sm text-primary">
          <ExternalLink className="w-3.5 h-3.5" />
          <span className="font-medium">Document your Netlify or Supabase function endpoints here</span>
        </div>
      </div>
    </div>
  );
}