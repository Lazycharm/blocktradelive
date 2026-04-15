import { Wallet, CreditCard, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";

const methods = [
  { id: "card", label: "Credit/Debit Card", desc: "Visa, Mastercard, AMEX" },
  { id: "paypal", label: "PayPal", desc: "Instant processing" },
  { id: "crypto", label: "Cryptocurrency", desc: "BTC, USDT, ETH" },
];

export default function AddFunds() {
  const [amount, setAmount] = useState("");
  const [method, setMethod] = useState("card");

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-foreground mb-6">Add Funds</h1>
      
      <div className="bg-card rounded-xl border border-border p-6 mb-5">
        <div className="flex items-center gap-3 mb-6 p-4 rounded-lg bg-primary/5 border border-primary/10">
          <Wallet className="w-5 h-5 text-primary" />
          <div>
            <div className="text-sm text-muted-foreground">Current Balance</div>
            <div className="text-2xl font-bold text-foreground">AED 0.00</div>
          </div>
        </div>
        
        <div className="mb-6">
          <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 block">Amount (AED)</label>
          <Input type="number" placeholder="Enter amount" value={amount} onChange={(e) => setAmount(e.target.value)} className="h-12 text-lg font-semibold bg-background" />
          <div className="flex gap-2 mt-3">
            {[30, 50, 100, 200, 500].map((v) => (
              <button key={v} onClick={() => setAmount(v.toString())}
                className="flex-1 py-2 rounded-lg text-sm font-medium bg-secondary text-muted-foreground hover:bg-secondary/80 transition-colors">
                AED {v}
              </button>
            ))}
          </div>
        </div>
        
        <div className="mb-6">
          <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 block">Payment Method</label>
          <div className="space-y-2">
            {methods.map((m) => (
              <button key={m.id} onClick={() => setMethod(m.id)}
                className={`w-full flex items-center gap-3 p-3.5 rounded-xl border transition-colors text-left ${
                  method === m.id ? "border-primary bg-primary/5" : "border-border hover:border-muted-foreground/30"
                }`}>
                <CreditCard className={`w-5 h-5 ${method === m.id ? "text-primary" : "text-muted-foreground"}`} />
                <div>
                  <div className="text-sm font-semibold text-foreground">{m.label}</div>
                  <div className="text-xs text-muted-foreground">{m.desc}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
        
        <Button className="w-full h-11 rounded-xl font-semibold" disabled={!amount}>
          <Wallet className="w-4 h-4 mr-2" />
          Add AED {amount || "0.00"}
        </Button>
      </div>
      
      <div className="flex items-center gap-2 text-xs text-muted-foreground justify-center">
        <Shield className="w-3.5 h-3.5" />
        All transactions are encrypted and secure
      </div>
    </div>
  );
}