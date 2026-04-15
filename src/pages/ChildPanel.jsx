import { Layers, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ChildPanel() {
  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold text-foreground mb-6">Child Panel</h1>
      
      <div className="bg-card rounded-xl border border-border p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
            <Layers className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Start Your Own SMM Panel</h3>
            <p className="text-sm text-muted-foreground">Create a white-label panel powered by our infrastructure</p>
          </div>
        </div>
        
        <div className="grid sm:grid-cols-2 gap-4 mb-6">
          {[
            "Custom domain & branding",
            "Set your own prices",
            "All services available",
            "Automated fulfillment",
            "Dashboard for your clients",
            "Revenue tracking",
          ].map((f) => (
            <div key={f} className="flex items-center gap-2 text-sm text-foreground">
              <div className="w-1.5 h-1.5 rounded-full bg-primary" />
              {f}
            </div>
          ))}
        </div>
        
        <Button className="rounded-xl font-semibold">
          <ExternalLink className="w-4 h-4 mr-2" />
          Get Started with Child Panel
        </Button>
      </div>
    </div>
  );
}