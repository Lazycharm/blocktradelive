import { useState, useCallback } from "react";
import { getSavedCurrency, saveCurrency, currencies } from "../lib/currency";

export function useCurrency() {
  const [currency, setCurrencyState] = useState(() => getSavedCurrency());

  const setCurrency = useCallback((code) => {
    const found = currencies.find(c => c.code === code);
    if (found) {
      saveCurrency(code);
      setCurrencyState(found);
      // Dispatch event so other components can react
      window.dispatchEvent(new CustomEvent("currencyChange", { detail: found }));
    }
  }, []);

  return { currency, setCurrency };
}