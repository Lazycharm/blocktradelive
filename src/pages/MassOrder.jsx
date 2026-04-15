import { ListOrdered, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";

export default function MassOrder() {
  const [orders, setOrders] = useState("");

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold text-foreground mb-6">Mass Order</h1>
      
      <div className="bg-card rounded-xl border border-border p-6">
        <div className="flex items-start gap-3 p-4 rounded-lg bg-primary/5 border border-primary/10 mb-6">
          <Info className="w-5 h-5 text-primary shrink-0 mt-0.5" />
          <div className="text-sm text-muted-foreground">
            <p className="font-semibold text-foreground mb-1">How to use Mass Order</p>
            <p>Enter one order per line in the following format:</p>
            <code className="block mt-2 p-2 rounded bg-secondary text-xs font-mono">service_id | link | quantity</code>
            <p className="mt-2">Example:</p>
            <code className="block mt-1 p-2 rounded bg-secondary text-xs font-mono">14304 | https://instagram.com/p/abc | 5000</code>
          </div>
        </div>
        
        <Textarea 
          placeholder="14304 | https://instagram.com/p/abc | 5000&#10;17832 | https://tiktok.com/@user/video/123 | 10000"
          value={orders}
          onChange={(e) => setOrders(e.target.value)}
          className="min-h-[200px] font-mono text-sm bg-background mb-4"
        />
        
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">
            {orders.split("\n").filter(l => l.trim()).length} orders
          </span>
          <Button className="rounded-xl font-semibold" disabled={!orders.trim()}>
            <ListOrdered className="w-4 h-4 mr-2" />
            Submit Mass Order
          </Button>
        </div>
      </div>
    </div>
  );
}