import { Clock, ChevronDown, ChevronUp } from "lucide-react";
import { useState, useEffect } from "react";
import { getSavedCurrency, formatPrice, convertFromAED } from "../../lib/currency";
import ServiceBadge from "./ServiceBadge";

export default function ServiceRow({ service, currency: propCurrency }) {
  const [expanded, setExpanded] = useState(false);
  const [currency, setCurrency] = useState(() => propCurrency || getSavedCurrency());

  useEffect(() => {
    if (propCurrency) setCurrency(propCurrency);
  }, [propCurrency]);

  useEffect(() => {
    if (propCurrency) return;
    const handler = (e) => setCurrency(e.detail);
    window.addEventListener("currencyChange", handler);
    return () => window.removeEventListener("currencyChange", handler);
  }, [propCurrency]);

  const formatNumber = (n) => {
    if (n >= 1000000000) return (n / 1000000000).toFixed(0) + "B";
    if (n >= 1000000) return (n / 1000000).toFixed(0) + "M";
    if (n >= 1000) return (n / 1000).toFixed(0) + "K";
    return n.toString();
  };

  return (
    <div className="border-b border-border last:border-0 hover:bg-secondary/30 transition-colors">
      <button onClick={() => setExpanded(!expanded)} className="w-full text-left px-4 py-3 sm:px-5 sm:py-3.5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              {service.badges?.map((b) => (
                <ServiceBadge key={b} type={b} />
              ))}
              <span className="text-xs text-muted-foreground font-mono">#{service.id}</span>
            </div>
            <p className="text-sm font-medium text-foreground leading-snug">{service.name}</p>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <div className="text-right">
              <div className="text-sm font-bold text-foreground">{formatPrice(service.rate, currency)}</div>
              <div className="text-[10px] text-muted-foreground">per 1K</div>
            </div>
            {expanded ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
          </div>
        </div>
      </button>
      
      {expanded && (
        <div className="px-4 pb-3 sm:px-5 sm:pb-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3 rounded-lg bg-secondary/50">
            <div>
              <div className="text-[10px] text-muted-foreground uppercase tracking-wider mb-0.5">Min Order</div>
              <div className="text-sm font-semibold text-foreground">{formatNumber(service.min)}</div>
            </div>
            <div>
              <div className="text-[10px] text-muted-foreground uppercase tracking-wider mb-0.5">Max Order</div>
              <div className="text-sm font-semibold text-foreground">{formatNumber(service.max)}</div>
            </div>
            <div>
              <div className="text-[10px] text-muted-foreground uppercase tracking-wider mb-0.5">Avg. Time</div>
              <div className="text-sm font-semibold text-foreground flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {service.time || "Varies"}
              </div>
            </div>
            <div>
              <div className="text-[10px] text-muted-foreground uppercase tracking-wider mb-0.5">Refill</div>
              <div className="text-sm font-semibold">
                {service.refill ? (
                  <span className="text-emerald-600">Yes</span>
                ) : (
                  <span className="text-muted-foreground">No</span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}