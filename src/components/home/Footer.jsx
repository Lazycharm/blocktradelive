import { Link } from "react-router-dom";
import { Instagram, Twitter, Youtube, Facebook, Send } from "lucide-react";

const links = {
  Platform: [
    { label: "Services", to: "/services" },
    { label: "API Access", to: "/dashboard/api" },
    { label: "Child Panels", to: "/dashboard" },
    { label: "Affiliates", to: "/dashboard" },
  ],
  Support: [
    { label: "Help Center", to: "/dashboard/tickets" },
    { label: "FAQ", to: "/" },
    { label: "Contact Us", to: "/dashboard/tickets" },
    { label: "Updates", to: "/dashboard/updates" },
  ],
  Company: [
    { label: "About", to: "/" },
    { label: "Terms of Service", to: "/" },
    { label: "Privacy Policy", to: "/" },
    { label: "Refund Policy", to: "/" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-navy border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <div className="text-xl font-bold text-white">Blocktradelive</div>
            <p className="mt-3 text-sm text-white/40 leading-relaxed max-w-xs">
              The premium social media marketing platform trusted by professionals worldwide.
            </p>
          </div>
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h4 className="text-sm font-semibold text-white/80 mb-4">{category}</h4>
              <ul className="space-y-2.5">
                {items.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to} className="text-sm text-white/40 hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/30">&copy; {new Date().getFullYear()} Blocktradelive. All rights reserved.</p>
          <div className="flex items-center gap-4">
            {[
              { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
              { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
              { icon: Youtube, href: "https://youtube.com", label: "YouTube" },
              { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
              { icon: Send, href: "https://t.me", label: "Telegram" },
            ].map(({ icon: Icon, href, label }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors">
                <Icon className="w-4 h-4 text-white/50 hover:text-white transition-colors" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}