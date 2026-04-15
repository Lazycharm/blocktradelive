import { motion } from "framer-motion";
import { UserPlus, Wallet, Search, Send, BarChart3 } from "lucide-react";

const steps = [
  { icon: UserPlus, step: "01", title: "Create Account", desc: "Sign up in seconds. No complex verification needed." },
  { icon: Wallet, step: "02", title: "Add Funds", desc: "Deposit via multiple payment methods. Funds available instantly." },
  { icon: Search, step: "03", title: "Choose Service", desc: "Browse our catalog and select the perfect service for your needs." },
  { icon: Send, step: "04", title: "Place Order", desc: "Enter your link, set quantity, and submit. That's it." },
  { icon: BarChart3, step: "05", title: "Track Delivery", desc: "Monitor real-time progress from your dashboard." },
];

const reveal = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55 } },
};

export default function HowItWorks() {
  return (
    <motion.section initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }} className="py-20 lg:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div variants={reveal} className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">How It Works</p>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground tracking-tight">Start growing in five simple steps</h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {steps.map((s, i) => (
            <motion.div key={s.step} variants={reveal} transition={{ delay: i * 0.05 }} className="relative text-center">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-primary/5">
                <s.icon className="w-6 h-6 text-primary" />
              </div>
              <span className="text-xs font-bold text-primary/60 uppercase tracking-wider">Step {s.step}</span>
              <h3 className="font-semibold text-foreground mt-1 mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground">{s.desc}</p>
              {i < steps.length - 1 && <div className="hidden lg:block absolute top-7 left-[60%] w-[80%] h-px bg-gradient-to-r from-primary/40 to-border" />}
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}