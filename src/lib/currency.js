// Base currency: USD. All service rates are stored in AED internally;
// AED ≈ USD × 3.675 — we treat 1 "unit" as 1 AED and convert outward.
// Exchange rates are relative to 1 AED (approximate).
export const currencies = [
  { code: "USD", symbol: "$",    name: "US Dollar",           rate: 0.272  },
  { code: "EUR", symbol: "€",    name: "Euro",                rate: 0.251  },
  { code: "GBP", symbol: "£",    name: "British Pound",       rate: 0.215  },
  { code: "AED", symbol: "AED",  name: "UAE Dirham",          rate: 1      },
  { code: "SAR", symbol: "SAR",  name: "Saudi Riyal",         rate: 1.02   },
  { code: "KWD", symbol: "KWD",  name: "Kuwaiti Dinar",       rate: 0.084  },
  { code: "QAR", symbol: "QAR",  name: "Qatari Riyal",        rate: 0.99   },
  { code: "BHD", symbol: "BHD",  name: "Bahraini Dinar",      rate: 0.103  },
  { code: "OMR", symbol: "OMR",  name: "Omani Rial",          rate: 0.105  },
  { code: "EGP", symbol: "EGP",  name: "Egyptian Pound",      rate: 13.4   },
  { code: "INR", symbol: "₹",    name: "Indian Rupee",        rate: 22.7   },
  { code: "PKR", symbol: "PKR",  name: "Pakistani Rupee",     rate: 76.0   },
  { code: "BDT", symbol: "৳",    name: "Bangladeshi Taka",    rate: 30.0   },
  { code: "TRY", symbol: "₺",    name: "Turkish Lira",        rate: 8.9    },
  { code: "JPY", symbol: "¥",    name: "Japanese Yen",        rate: 40.5   },
  { code: "CNY", symbol: "¥",    name: "Chinese Yuan",        rate: 1.97   },
  { code: "KRW", symbol: "₩",    name: "South Korean Won",    rate: 376    },
  { code: "CAD", symbol: "CA$",  name: "Canadian Dollar",     rate: 0.375  },
  { code: "AUD", symbol: "A$",   name: "Australian Dollar",   rate: 0.422  },
  { code: "CHF", symbol: "CHF",  name: "Swiss Franc",         rate: 0.244  },
  { code: "SGD", symbol: "S$",   name: "Singapore Dollar",    rate: 0.365  },
  { code: "MYR", symbol: "RM",   name: "Malaysian Ringgit",   rate: 1.28   },
  { code: "IDR", symbol: "Rp",   name: "Indonesian Rupiah",   rate: 4390   },
  { code: "THB", symbol: "฿",    name: "Thai Baht",           rate: 9.87   },
  { code: "PHP", symbol: "₱",    name: "Philippine Peso",     rate: 15.9   },
  // Africa
  { code: "NGN", symbol: "₦",    name: "Nigerian Naira",      rate: 436    },
  { code: "GHS", symbol: "GH₵",  name: "Ghanaian Cedi",       rate: 4.12   },
  { code: "KES", symbol: "KSh",  name: "Kenyan Shilling",     rate: 35.3   },
  { code: "UGX", symbol: "USh",  name: "Ugandan Shilling",    rate: 1020   },
  { code: "TZS", symbol: "TSh",  name: "Tanzanian Shilling",  rate: 703    },
  { code: "RWF", symbol: "RF",   name: "Rwandan Franc",       rate: 352    },
  { code: "ZMW", symbol: "ZK",   name: "Zambian Kwacha",      rate: 6.84   },
  { code: "ETB", symbol: "Br",   name: "Ethiopian Birr",      rate: 32.8   },
  { code: "XOF", symbol: "CFA",  name: "West African CFA",    rate: 164    },
  { code: "ZAR", symbol: "R",    name: "South African Rand",  rate: 4.97   },
  { code: "MZN", symbol: "MT",   name: "Mozambican Metical",  rate: 17.4   },
  // Americas / Europe
  { code: "BRL", symbol: "R$",   name: "Brazilian Real",      rate: 1.58   },
  { code: "MXN", symbol: "MX$",  name: "Mexican Peso",        rate: 5.48   },
  { code: "COP", symbol: "COP$", name: "Colombian Peso",      rate: 1099   },
  { code: "ARS", symbol: "AR$",  name: "Argentine Peso",      rate: 244    },
  { code: "RUB", symbol: "₽",    name: "Russian Ruble",       rate: 25.0   },
  { code: "PLN", symbol: "zł",   name: "Polish Zloty",        rate: 1.08   },
  { code: "SEK", symbol: "kr",   name: "Swedish Krona",       rate: 2.83   },
  { code: "NOK", symbol: "kr",   name: "Norwegian Krone",     rate: 2.96   },
];

// Country code → currency code mapping for auto-detection
const COUNTRY_CURRENCY = {
  US: "USD", GB: "GBP", DE: "EUR", FR: "EUR", IT: "EUR", ES: "EUR",
  NL: "EUR", BE: "EUR", PT: "EUR", AT: "EUR", IE: "EUR", FI: "EUR",
  GR: "EUR", AE: "AED", SA: "SAR", KW: "KWD", QA: "QAR", BH: "BHD",
  OM: "OMR", EG: "EGP", IN: "INR", PK: "PKR", BD: "BDT", TR: "TRY",
  JP: "JPY", CN: "CNY", KR: "KRW", CA: "CAD", AU: "AUD", CH: "CHF",
  SG: "SGD", MY: "MYR", ID: "IDR", TH: "THB", PH: "PHP", NG: "NGN",
  GH: "GHS", KE: "KES", UG: "UGX", TZ: "TZS", RW: "RWF", ZM: "ZMW",
  ET: "ETB", SN: "XOF", CI: "XOF", ML: "XOF", BF: "XOF", TG: "XOF",
  BJ: "XOF", NE: "XOF", ZA: "ZAR", MZ: "MZN", BR: "BRL", MX: "MXN",
  CO: "COP", AR: "ARS", RU: "RUB", PL: "PLN", SE: "SEK", NO: "NOK",
};

const STORAGE_KEY = "blocktradelive_currency";
const GEO_CACHE_KEY = "blocktradelive_geo";

const USD = currencies.find(c => c.code === "USD");

export function getSavedCurrency() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return currencies.find(c => c.code === saved) || USD;
  } catch {
    return USD;
  }
}

export function saveCurrency(code) {
  try { localStorage.setItem(STORAGE_KEY, code); } catch {}
}

/**
 * Detects country via ipapi.co and auto-selects the matching currency.
 * Caches result for 24 h. Only runs once if user hasn't manually chosen.
 */
export async function autoDetectCurrency() {
  try {
    // If user already explicitly chose, respect it
    if (localStorage.getItem(STORAGE_KEY)) return null;

    // Use cached geo result
    const geoRaw = sessionStorage.getItem(GEO_CACHE_KEY);
    let countryCode;
    if (geoRaw) {
      countryCode = geoRaw;
    } else {
      const res = await fetch("https://ipapi.co/country/", { signal: AbortSignal.timeout(4000) });
      if (!res.ok) return null;
      countryCode = (await res.text()).trim().toUpperCase();
      sessionStorage.setItem(GEO_CACHE_KEY, countryCode);
    }

    const currencyCode = COUNTRY_CURRENCY[countryCode];
    if (!currencyCode) return null;
    const detected = currencies.find(c => c.code === currencyCode);
    if (!detected) return null;

    // Save as preference and return
    saveCurrency(detected.code);
    return detected;
  } catch {
    return null;
  }
}

export function convertFromAED(aedAmount, currency) {
  return aedAmount * currency.rate;
}

export function formatPrice(aedAmount, currency) {
  const converted = convertFromAED(aedAmount, currency);
  const decimals = converted < 1 ? 3 : converted < 100 ? 2 : 0;
  return `${currency.symbol} ${converted.toFixed(decimals)}`;
}