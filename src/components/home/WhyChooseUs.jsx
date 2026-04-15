import { motion } from "framer-motion";
import { Zap, ShoppingCart, Globe, DollarSign, Headphones, Code, Layers, RefreshCcw } from "lucide-react";

const features = [
  { icon: Zap, title: "Lightning Fast", desc: "Most orders start within minutes. Our automated systems ensure rapid delivery across all platforms." },
  { icon: ShoppingCart, title: "Easy Ordering", desc: "Place orders in seconds with our streamlined interface. Bulk and mass ordering supported." },
  { icon: Globe, title: "Wide Coverage", desc: "5,000+ services across Instagram, TikTok, YouTube, Facebook, Twitter/X, and more." },
  { icon: DollarSign, title: "Best Pricing", desc: "Competitive wholesale rates with volume discounts. Start from as low as $0.01 per 1,000." },
  { icon: Headphones, title: "24/7 Support", desc: "Dedicated support team available around the clock via tickets and live chat." },
  { icon: Code, title: "Powerful API", desc: "Full REST API access for seamless integration with your systems and workflows." },
  { icon: Layers, title: "Child Panels", desc: "Launch your own SMM panel powered by our infrastructure. White-label ready." },
  { icon: RefreshCcw, title: "Auto Refill", desc: "Automatic refill on guaranteed services. Your orders stay fulfilled without manual intervention." },
];

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

export default function WhyChooseUs() {
  return (
    <motion.section initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }} className="py-20 lg:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div variants={item} className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">Why Choose Us</p>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground tracking-tight">Built for professionals who demand reliability</h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Everything you need to scale social media services, from single orders to enterprise-level operations.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, index) => (
            <motion.div
              key={f.title}
              variants={item}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -8, scale: 1.01 }}
              className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
            >
              <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <f.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}