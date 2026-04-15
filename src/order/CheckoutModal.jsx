import { useState } from "react";
import { Bitcoin, X, Shield, CheckCircle2, Loader2, Copy, Check, Smartphone, Zap, Phone, Wifi } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatPrice } from "../lib/currency";
import { createOrder } from "@/services/orders";
import { useAuth } from "@/lib/AuthContext";

// Payment method config â€” update the merchant details for your live accounts
const PAYMENT_METHODS = [
  {
    id: "ziina",
    label: "Ziina",
    desc: "Instant payment via Ziina app",
    tag: "Gulf & MENA",
    color: "text-violet-500",
    bg: "bg-violet-500/10",
    border: "border-violet-500/30",
    icon: Zap,
    merchant: { name: "Blocktradelive", phone: "+971-XX-XXX-XXXX" },
  },
  {
    id: "crypto",
    label: "Cryptocurrency",
    desc: "BTC Â· USDT Â· ETH Â· BNB",
    tag: "Worldwide",
    color: "text-amber-500",
    bg: "bg-amber-500/10",
    border: "border-amber-500/30",
    icon: Bitcoin,
    merchant: {
      BTC:  "bc1qxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
      USDT: "TXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXx (TRC-20)",
      ETH:  "0xXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
      BNB:  "bnbXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
    },
  },
  {
    id: "botim",
    label: "Botim Pay",
    desc: "Pay via Botim â€” Gulf & Africa",
    tag: "Gulf Â· Africa",
    color: "text-blue-500",
    bg: "bg-blue-500/10",
    border: "border-blue-500/30",
    icon: Phone,
    merchant: { name: "Blocktradelive", phone: "+971-XX-XXX-XXXX" },
  },
  {
    id: "airtel",
    label: "Airtel Money",
    desc: "Mobile money payment",
    tag: "Africa",
    color: "text-red-500",
    bg: "bg-red-500/10",
    border: "border-red-500/30",
    icon: Smartphone,
    merchant: { name: "Blocktradelive", number: "0XXXXXXXXXX", ref: "BTLSMM" },
  },
  {
    id: "mtn",
    label: "MTN MoMo",
    desc: "Mobile Money payment",
    tag: "Africa",
    color: "text-yellow-500",
    bg: "bg-yellow-500/10",
    border: "border-yellow-600/30",
    icon: Wifi,
    merchant: { name: "Blocktradelive", number: "0XXXXXXXXXX", ref: "BTLSMM" },
  },
  {
    id: "chipper",
    label: "Chipper Cash",
    desc: "Send via Chipper $tag",
    tag: "Africa",
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/30",
    icon: Zap,
    merchant: { tag: "$blocktradelive", name: "Blocktradelive" },
  },
];

export default function CheckoutModal({ order, currency, onClose, onSuccess }) {
  const { user } = useAuth();
  const [step, setStep] = useState("method");
  const [method, setMethod] = useState("ziina");
  const [cryptoCoin, setCryptoCoin] = useState("USDT");
  const [txRef, setTxRef] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState("");

  const totalAED = order.costAED;
  const totalDisplay = formatPrice(totalAED, currency);
  const selectedMethod = PAYMENT_METHODS.find((m) => m.id === method);

  const copyText = (text, key) => {
    navigator.clipboard.writeText(text).catch(() => {});
    setCopied(key);
    setTimeout(() => setCopied(""), 2000);
  };

  const handleConfirm = async () => {
    setLoading(true);
    setError("");
    try {
      await new Promise((r) => setTimeout(r, 900));
      const ref = txRef.trim() || "TXN-" + Math.random().toString(36).substring(2, 10).toUpperCase();
      await createOrder(
        {
          service_id: order.service.id,
          service_name: order.service.name,
          platform: order.service.platform,
          link: order.link,
          quantity: parseInt(order.quantity),
          cost_aed: totalAED,
          currency_code: currency.code,
          payment_method: selectedMethod?.label || method,
          status: "pending",
          transaction_ref: ref,
        },
        user
      );
      setStep("success");
      onSuccess?.();
    } catch (e) {
      console.error(e);
      setError(e.message || "Unable to place the order. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // â”€â”€ Success â”€â”€
  if (step === "success") {
    return (
      <ModalShell onClose={onClose}>
        <div className="text-center py-6">
          <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-500/15 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-8 h-8 text-emerald-500" />
          </div>
          <h2 className="text-xl font-bold text-foreground mb-1">Order Submitted!</h2>
          <p className="text-sm text-muted-foreground mb-4">
            Once we verify your payment your order will go live automatically.
          </p>
          <div className="bg-secondary/50 rounded-xl p-4 text-sm mb-6 space-y-2">
            <Row label="Service" value={order.service.name} />
            <Row label="Quantity" value={parseInt(order.quantity).toLocaleString()} />
            <Row label="Total" value={totalDisplay} />
            <Row label="Method" value={selectedMethod?.label} />
          </div>
          <Button className="w-full" onClick={onClose}>Done</Button>
        </div>
      </ModalShell>
    );
  }

  // â”€â”€ Payment Instructions â”€â”€
  if (step === "pay") {
    const m = selectedMethod;
    const coin = m.merchant?.[cryptoCoin];

    return (
      <ModalShell onClose={onClose} title={`Pay with ${m.label}`} onBack={() => setStep("method")}>
        {/* Amount banner */}
        <div className={`rounded-xl ${m.bg} border ${m.border} p-4 mb-4 text-center`}>
          <p className="text-xs text-muted-foreground mb-0.5">Amount to send</p>
          <p className={`text-2xl font-extrabold ${m.color}`}>{totalDisplay}</p>
          {m.id === "crypto" && <p className="text-xs text-muted-foreground mt-1">â‰ˆ in {cryptoCoin}</p>}
        </div>

        {/* Crypto coin selector */}
        {m.id === "crypto" && (
          <div className="flex gap-2 mb-4">
            {Object.keys(m.merchant).map((coin) => (
              <button
                key={coin}
                onClick={() => setCryptoCoin(coin)}
                className={`flex-1 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                  cryptoCoin === coin ? "border-amber-500 bg-amber-500/15 text-amber-500" : "border-border text-muted-foreground hover:border-amber-500/40"
                }`}
              >
                {coin}
              </button>
            ))}
          </div>
        )}

        {/* Instructions per method */}
        <div className="space-y-3 mb-4">
          {(m.id === "ziina" || m.id === "botim") && (
            <>
              <InstructionStep n={1} text={`Open the ${m.label} app on your phone`} />
              <InstructionStep n={2} text="Tap Send / Pay" />
              <InstructionStep n={3}>
                <span>Search for or send to: </span>
                <CopyField value={m.merchant.phone} label="phone" copied={copied} onCopy={copyText} mono />
              </InstructionStep>
              <InstructionStep n={4} text={`Enter exactly ${totalDisplay} and add your order note`} />
              <InstructionStep n={5} text="Paste the transaction ID below after sending" />
            </>
          )}

          {m.id === "crypto" && (
            <>
              <InstructionStep n={1} text={`Send exactly ${totalDisplay} worth of ${cryptoCoin}`} />
              <InstructionStep n={2}>
                <span>To address:</span>
                <CopyField value={coin} label="address" copied={copied} onCopy={copyText} mono />
              </InstructionStep>
              <InstructionStep n={3} text="Wait for 1 network confirmation (usually < 5 min for USDT TRC-20)" />
              <InstructionStep n={4} text="Paste the transaction hash / TXID below" />
            </>
          )}

          {(m.id === "airtel" || m.id === "mtn") && (
            <>
              <InstructionStep n={1} text={`Dial ${m.id === "airtel" ? "*334#" : "*170#"} or open the ${m.label} app`} />
              <InstructionStep n={2} text="Select Send Money â†’ To Phone Number" />
              <InstructionStep n={3}>
                <span>Number: </span>
                <CopyField value={m.merchant.number} label="number" copied={copied} onCopy={copyText} mono />
              </InstructionStep>
              <InstructionStep n={4} text={`Send ${totalDisplay} â€” use reference code:`}>
                <CopyField value={m.merchant.ref} label="ref" copied={copied} onCopy={copyText} />
              </InstructionStep>
              <InstructionStep n={5} text="Enter the M-PESA / MoMo confirmation code below" />
            </>
          )}

          {m.id === "chipper" && (
            <>
              <InstructionStep n={1} text="Open Chipper Cash app" />
              <InstructionStep n={2} text="Tap Send Money" />
              <InstructionStep n={3}>
                <span>Search tag: </span>
                <CopyField value={m.merchant.tag} label="tag" copied={copied} onCopy={copyText} mono />
              </InstructionStep>
              <InstructionStep n={4} text={`Send ${totalDisplay} and add "SMM Order" in the note`} />
              <InstructionStep n={5} text="Copy the Chipper transaction ID and paste below" />
            </>
          )}
        </div>

        {/* Transaction reference input */}
        <div className="mb-4">
          <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">
            Transaction ID / Reference <span className="normal-case text-muted-foreground/60">(optional but speeds up verification)</span>
          </label>
          <Input
            placeholder="e.g. ABC12345XYZ"
            value={txRef}
            onChange={(e) => setTxRef(e.target.value)}
            className="bg-background font-mono text-sm"
          />
        </div>

        {error && <p className="text-sm text-destructive mb-3">{error}</p>}

        <Button className="w-full h-11 rounded-xl font-semibold" onClick={handleConfirm} disabled={loading}>
          {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <CheckCircle2 className="w-4 h-4 mr-2" />}
          {loading ? "Submitting orderâ€¦" : "I've Sent the Payment"}
        </Button>
        <div className="flex items-center gap-2 justify-center mt-3 text-xs text-muted-foreground">
          <Shield className="w-3 h-3" /> Orders verified within 15 minutes
        </div>
      </ModalShell>
    );
  }

  // â”€â”€ Method Selection â”€â”€
  return (
    <ModalShell onClose={onClose} title="Choose Payment Method">
      <div className="bg-secondary/30 rounded-lg p-3 text-sm mb-4 space-y-1.5">
        <Row label="Service" value={order.service.name} truncate />
        <Row label="Quantity" value={parseInt(order.quantity).toLocaleString()} />
        <div className="border-t border-border my-1 pt-1.5 flex items-center justify-between font-bold">
          <span className="text-foreground">Total</span>
          <span className="text-primary text-base">{totalDisplay}</span>
        </div>
      </div>

      <div className="space-y-2 mb-4">
        {PAYMENT_METHODS.map((m) => {
          const Icon = m.icon;
          const active = method === m.id;
          return (
            <button
              key={m.id}
              onClick={() => setMethod(m.id)}
              className={`w-full flex items-center gap-3 p-3.5 rounded-xl border transition-colors text-left ${
                active ? `${m.border} ${m.bg}` : "border-border hover:border-primary/30"
              }`}
            >
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${active ? m.bg : "bg-secondary"}`}>
                <Icon className={`w-4 h-4 ${active ? m.color : "text-muted-foreground"}`} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-foreground">{m.label}</span>
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${m.bg} ${m.color}`}>{m.tag}</span>
                </div>
                <div className="text-xs text-muted-foreground">{m.desc}</div>
              </div>
              {active && <CheckCircle2 className={`w-4 h-4 ${m.color} shrink-0`} />}
            </button>
          );
        })}
      </div>

      <Button className="w-full h-11 rounded-xl font-semibold" onClick={() => setStep("pay")}>
        Continue â†’
      </Button>
    </ModalShell>
  );
}

// â”€â”€ Helper components â”€â”€

function InstructionStep({ n, text, children }) {
  return (
    <div className="flex gap-3 items-start">
      <span className="w-5 h-5 rounded-full bg-primary/15 text-primary text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">{n}</span>
      <div className="text-sm text-foreground leading-snug">
        {text}
        {children}
      </div>
    </div>
  );
}

function CopyField({ value, label, copied, onCopy, mono }) {
  const isCopied = copied === label;
  return (
    <div className="flex items-center gap-2 mt-1.5 bg-secondary/60 rounded-lg px-3 py-1.5">
      <span className={`flex-1 text-sm text-foreground ${mono ? "font-mono" : "font-semibold"} break-all`}>{value}</span>
      <button
        onClick={() => onCopy(value, label)}
        className="shrink-0 text-muted-foreground hover:text-foreground transition-colors"
        title="Copy"
      >
        {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
      </button>
    </div>
  );
}

function ModalShell({ children, onClose, title, onBack }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-card rounded-2xl border border-border shadow-2xl w-full max-w-md p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            {onBack && (
              <button onClick={onBack} className="text-xs text-muted-foreground hover:text-foreground transition-colors">â† Back</button>
            )}
            <h2 className="text-lg font-bold text-foreground">{title || "Checkout"}</h2>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-secondary text-muted-foreground">
            <X className="w-4 h-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

function Row({ label, value, truncate }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <span className="text-muted-foreground shrink-0">{label}</span>
      <span className={`text-foreground font-medium text-right ${truncate ? "truncate max-w-[200px]" : ""}`}>{value}</span>
    </div>
  );
}
