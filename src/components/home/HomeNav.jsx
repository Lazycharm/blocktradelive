import { useState } from "react";
import CurrencySelector from "../CurrencySelector";
import { Link } from "react-router-dom";
import { Menu, X, Instagram, Twitter, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/AuthContext";

export default function HomeNav() {
  const [open, setOpen] = useState(false);
  const { isAuthenticated } = useAuth();
  const primaryPath = isAuthenticated ? "/dashboard" : "/auth";

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-navy/80 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="text-xl font-bold text-white">Blocktradelive</Link>

          <div className="hidden md:flex items-center gap-8">
            <Link to="/services" className="text-sm text-white/60 hover:text-white transition-colors">Services</Link>
            <Link to="/dashboard/api" className="text-sm text-white/60 hover:text-white transition-colors">API</Link>
            <Link to="/" className="text-sm text-white/60 hover:text-white transition-colors">Pricing</Link>
            <Link to="/" className="text-sm text-white/60 hover:text-white transition-colors">FAQ</Link>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <div className="flex items-center gap-2">
              {[
                { icon: Instagram, href: "https://instagram.com" },
                { icon: Twitter, href: "https://twitter.com" },
                { icon: Send, href: "https://t.me" },
              ].map(({ icon: Icon, href }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-7 h-7 rounded-md flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
            <CurrencySelector dark={true} />
            <div className="w-px h-4 bg-white/10" />
            <Link to="/auth">
              <Button variant="ghost" className="text-white/70 hover:text-white hover:bg-white/10">
                {isAuthenticated ? "Switch Account" : "Sign In"}
              </Button>
            </Link>
            <Link to={primaryPath}>
              <Button className="rounded-lg font-semibold">{isAuthenticated ? "Open Dashboard" : "Get Started"}</Button>
            </Link>
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-white"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-navy border-t border-white/5 px-4 pb-6 pt-2">
          <div className="space-y-1">
            {["Services", "API", "Pricing", "FAQ"].map((item) => (
              <Link
                key={item}
                to={item === "Services" ? "/services" : item === "API" ? "/dashboard/api" : "/"}
                onClick={() => setOpen(false)}
                className="block py-2.5 text-white/60 hover:text-white text-sm"
              >
                {item}
              </Link>
            ))}
          </div>
          <div className="mt-4 flex flex-col gap-2">
            <Link to={primaryPath} onClick={() => setOpen(false)}>
              <Button className="w-full rounded-lg font-semibold">{isAuthenticated ? "Open Dashboard" : "Get Started"}</Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}