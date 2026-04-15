import { useState, useEffect } from "react";
import { getSavedCurrency, formatPrice } from "../lib/currency";
import { Search, ShoppingCart } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { platforms, services } from "../lib/servicesData";
import CheckoutModal from "../order/CheckoutModal";

export default function NewOrder() {
  const [currency, setCurrency] = useState(() => getSavedCurrency());
  const [platform, setPlatform] = useState("instagram");
  const [selectedService, setSelectedService] = useState(null);
  const [link, setLink] = useState("");
  const [quantity, setQuantity] = useState("");
  const [search, setSearch] = useState("");
  const [showCheckout, setShowCheckout] = useState(false);

  useEffect(() => {
    const handler = (e) => setCurrency(e.detail);
    window.addEventListener("currencyChange", handler);
    return () => window.removeEventListener("currencyChange", handler);
  }, []);

  const filteredServices = services
    .filter(s => s.platform === platform)
    .filter(s => !search || s.name.toLowerCase().includes(search.toLowerCase()));

  const costAED = selectedService && quantity
    ? (selectedService.rate / 1000) * parseInt(quantity || 0)
    : 0;
  const costDisplay = costAED > 0 ? formatPrice(costAED, currency) : `${currency.symbol} 0.00`;

  const qty = parseInt(quantity || 0);
  const isValid = selectedService && link.trim() && qty >= (selectedService?.min || 0) && qty <= (selectedService?.max || Infinity);

  const handleSuccess = () => {
    setShowCheckout(false);
    setSelectedService(null);
    setLink("");
    setQuantity("");
    setSearch("");
  };

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold text-foreground mb-6">New Order</h1>
      
      <div className="bg-card rounded-xl border border-border overflow-hidden">
        {/* Platform Selection */}
        <div className="p-5 border-b border-border">
          <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 block">Platform</label>
          <div className="flex gap-2 flex-wrap">
            {platforms.filter(p => p.id !== "all").map((p) => (
              <button key={p.id} onClick={() => { setPlatform(p.id); setSelectedService(null); }}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  platform === p.id ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:bg-secondary/80"
                }`}>
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Service Selection */}
        <div className="p-5 border-b border-border">
          <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 block">Service</label>
          <div className="relative mb-3">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search services..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9 bg-background" />
          </div>
          <div className="max-h-48 overflow-y-auto space-y-1 rounded-lg border border-border bg-background p-1">
            {filteredServices.map((s) => (
              <button key={s.id} onClick={() => setSelectedService(s)}
                className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                  selectedService?.id === s.id ? "bg-primary/10 text-primary" : "hover:bg-secondary text-foreground"
                }`}>
                <div className="flex justify-between items-center">
                  <span className="truncate mr-2">{s.name}</span>
                  <span className="shrink-0 text-xs font-semibold">{formatPrice(s.rate, currency)}/1K</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Link & Quantity */}
        <div className="p-5 space-y-4">
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 block">Link</label>
            <Input placeholder="https://..." value={link} onChange={(e) => setLink(e.target.value)} className="bg-background" />
          </div>
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 block">
              Quantity {selectedService && <span className="normal-case font-normal text-muted-foreground">(Min: {selectedService.min.toLocaleString()} — Max: {selectedService.max.toLocaleString()})</span>}
            </label>
            <Input type="number" placeholder="Enter quantity" value={quantity} onChange={(e) => setQuantity(e.target.value)} className="bg-background" />
            {selectedService && qty > 0 && (qty < selectedService.min || qty > selectedService.max) && (
              <p className="text-xs text-destructive mt-1">Quantity must be between {selectedService.min.toLocaleString()} and {selectedService.max.toLocaleString()}</p>
            )}
          </div>
        </div>

        {/* Order Summary */}
        <div className="p-5 bg-secondary/30 border-t border-border">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-muted-foreground">Estimated Cost</span>
            <span className="text-2xl font-bold text-foreground">{costDisplay}</span>
          </div>
          <Button className="w-full h-11 rounded-xl font-semibold" disabled={!isValid} onClick={() => setShowCheckout(true)}>
            <ShoppingCart className="w-4 h-4 mr-2" />
            Proceed to Payment
          </Button>
        </div>
      </div>

      {showCheckout && (
        <CheckoutModal
          order={{ service: selectedService, link, quantity, costAED }}
          currency={currency}
          onClose={() => setShowCheckout(false)}
          onSuccess={handleSuccess}
        />
      )}
    </div>
  );
}