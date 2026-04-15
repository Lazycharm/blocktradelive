import { useState, useEffect } from "react";
import { ChevronDown, Globe } from "lucide-react";
import { currencies, getSavedCurrency, saveCurrency, autoDetectCurrency } from "../lib/currency";

export default function CurrencySelector({ dark = false }) {
  const [currency, setCurrencyState] = useState(() => getSavedCurrency());
  const [open, setOpen] = useState(false);
  const [detecting, setDetecting] = useState(false);

  // Auto-detect on first load if no preference saved
  useEffect(() => {
    setDetecting(true);
    autoDetectCurrency().then((detected) => {
      if (detected) {
        setCurrencyState(detected);
        window.dispatchEvent(new CustomEvent("currencyChange", { detail: detected }));
      }
    }).finally(() => setDetecting(false));
  }, []);

  useEffect(() => {
    const handler = (e) => setCurrencyState(e.detail);
    window.addEventListener("currencyChange", handler);
    return () => window.removeEventListener("currencyChange", handler);
  }, []);

  const select = (c) => {
    saveCurrency(c.code);
    setCurrencyState(c);
    window.dispatchEvent(new CustomEvent("currencyChange", { detail: c }));
    setOpen(false);
  };

  const base = dark
    ? "bg-white/10 border-white/20 text-white hover:bg-white/15"
    : "bg-secondary border-border text-foreground hover:bg-secondary/80";

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors ${base}`}
        title="Change currency"
      >
        {detecting ? <Globe className="w-3 h-3 opacity-60 animate-pulse" /> : null}
        {currency.code}
        <ChevronDown className="w-3 h-3 opacity-60" />
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 mt-1 z-50 w-60 bg-card border border-border rounded-xl shadow-xl overflow-hidden">
            <div className="px-3 py-2 border-b border-border text-xs text-muted-foreground font-medium">
              Select currency (auto-detected from location)
            </div>
            <div className="max-h-72 overflow-y-auto">
              {currencies.map((c) => (
                <button
                  key={c.code}
                  onClick={() => select(c)}
                  className={`w-full flex items-center justify-between px-3 py-2 text-sm hover:bg-secondary transition-colors ${
                    currency.code === c.code ? "text-primary font-semibold bg-primary/5" : "text-foreground"
                  }`}
                >
                  <span>{c.name}</span>
                  <span className="text-xs text-muted-foreground font-mono">{c.code}</span>
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}