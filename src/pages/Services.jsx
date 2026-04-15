import { useState, useMemo, useEffect } from "react";
import { getSavedCurrency } from "../lib/currency";
import { Search, SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { platforms, serviceTypes, services } from "../lib/servicesData";
import ServiceRow from "../components/services/ServiceRow";

export default function Services() {
  const [currency, setCurrency] = useState(() => getSavedCurrency());
  const [search, setSearch] = useState("");
  const [platform, setPlatform] = useState("all");
  const [type, setType] = useState("all");
  const [sortBy, setSortBy] = useState("name");

  const filtered = useMemo(() => {
    let result = services;
    
    if (platform !== "all") {
      result = result.filter(s => s.platform === platform);
    }
    if (type !== "all") {
      result = result.filter(s => s.type === type);
    }
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(s => 
        s.name.toLowerCase().includes(q) || 
        s.id.toString().includes(q)
      );
    }
    
    if (sortBy === "price-low") result = [...result].sort((a, b) => a.rate - b.rate);
    else if (sortBy === "price-high") result = [...result].sort((a, b) => b.rate - a.rate);
    else result = [...result].sort((a, b) => a.name.localeCompare(b.name));
    
    return result;
  }, [search, platform, type, sortBy]);

  useEffect(() => {
    const handler = (e) => setCurrency(e.detail);
    window.addEventListener("currencyChange", handler);
    return () => window.removeEventListener("currencyChange", handler);
  }, []);

  // Get available types for selected platform
  const availableTypes = useMemo(() => {
    const src = platform === "all" ? services : services.filter(s => s.platform === platform);
    return [...new Set(src.map(s => s.type))];
  }, [platform]);

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">Service Catalog</h1>
        <p className="text-sm text-muted-foreground mt-1">Browse and search our full range of social media services</p>
      </div>

      {/* Search */}
      <div className="relative mb-5">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input 
          placeholder="Search services by name or ID..." 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10 h-11 rounded-xl bg-card"
        />
      </div>

      {/* Platform Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-4 scrollbar-hide">
        {platforms.map((p) => (
          <button key={p.id} onClick={() => { setPlatform(p.id); setType("all"); }}
            className={cn(
              "px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors",
              platform === p.id 
                ? "bg-primary text-primary-foreground" 
                : "bg-card text-muted-foreground hover:bg-secondary border border-border"
            )}>
            {p.label}
          </button>
        ))}
      </div>

      {/* Type Filter + Sort */}
      <div className="flex flex-wrap items-center gap-2 mb-5">
        <div className="flex gap-1.5 overflow-x-auto flex-1 min-w-0">
          <button onClick={() => setType("all")}
            className={cn(
              "px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-colors",
              type === "all" ? "bg-foreground text-background" : "text-muted-foreground hover:bg-secondary"
            )}>
            All Types
          </button>
          {availableTypes.map((t) => (
            <button key={t} onClick={() => setType(t)}
              className={cn(
                "px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-colors",
                type === t ? "bg-foreground text-background" : "text-muted-foreground hover:bg-secondary"
              )}>
              {t}
            </button>
          ))}
        </div>
        
        <div className="flex items-center gap-2 shrink-0">
          <SlidersHorizontal className="w-3.5 h-3.5 text-muted-foreground" />
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}
            className="text-xs bg-card border border-border rounded-md px-2 py-1.5 text-foreground">
            <option value="name">Name</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Results */}
      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="px-5 py-3 border-b border-border bg-secondary/30">
          <span className="text-xs font-medium text-muted-foreground">
            {filtered.length} service{filtered.length !== 1 ? "s" : ""} found
          </span>
        </div>
        
        {filtered.length === 0 ? (
          <div className="p-12 text-center">
            <Search className="w-10 h-10 text-muted-foreground/30 mx-auto mb-3" />
            <p className="text-sm text-muted-foreground">No services match your filters. Try adjusting your search.</p>
          </div>
        ) : (
          <div>
            {filtered.map((service) => (
              <ServiceRow key={service.id} service={service} currency={currency} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}