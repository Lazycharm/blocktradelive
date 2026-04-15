import { RotateCcw } from "lucide-react";

export default function Refunds() {
  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold text-foreground mb-6">Refund Requests</h1>
      
      <div className="bg-card rounded-xl border border-border">
        <div className="p-12 text-center">
          <RotateCcw className="w-12 h-12 text-muted-foreground/20 mx-auto mb-4" />
          <h3 className="font-semibold text-foreground mb-1">No refund requests</h3>
          <p className="text-sm text-muted-foreground">Refund requests for your orders will appear here.</p>
        </div>
      </div>
    </div>
  );
}