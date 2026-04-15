import { MessageSquare, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Tickets() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-foreground">Support Tickets</h1>
        <Button className="rounded-xl font-semibold">
          <Plus className="w-4 h-4 mr-2" />
          New Ticket
        </Button>
      </div>
      
      <div className="bg-card rounded-xl border border-border">
        <div className="p-12 text-center">
          <MessageSquare className="w-12 h-12 text-muted-foreground/20 mx-auto mb-4" />
          <h3 className="font-semibold text-foreground mb-1">No tickets</h3>
          <p className="text-sm text-muted-foreground">Create a support ticket if you need help with an order or have any questions.</p>
        </div>
      </div>
    </div>
  );
}