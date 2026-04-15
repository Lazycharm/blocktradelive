import { motion } from "framer-motion";
import { ListOrdered, Activity, Code, MessageSquare, Users, Layers, RotateCcw, Bell } from "lucide-react";

const features = [
  { icon: ListOrdered, title: "Mass Ordering", desc: "Submit hundreds of orders at once with our bulk ordering tool." },
  { icon: Activity, title: "Real-Time Tracking", desc: "Monitor every order's progress with live status updates." },
  { icon: Code, title: "API Integration", desc: "Full REST API for automating your workflow and building custom tools." },
  { icon: MessageSquare, title: "Ticket System", desc: "Get help fast with our organized support ticketing system." },
  { icon: Users, title: "Affiliate Program", desc: "Earn commissions by referring new users to the platform." },
  { icon: Layers, title: "Child Panels", desc: "Start your own SMM business with our white-label panel solution." },
  { icon: RotateCcw, title: "Refund System", desc: "Easy refund requests for any service issues. Fair and transparent." },
  { icon: Bell, title: "Announcements", desc: "Stay informed about new services, updates, and platform news." },
];

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Features() {
  return (
    <motion.section initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }} className="py-20 lg:py-28 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div variants={fadeUp} className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">Platform Features</p>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground tracking-tight">Everything you need, all in one place</h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f, index) => (
            <motion.div
              key={f.title}
              variants={fadeUp}
              transition={{ delay: index * 0.04 }}
              whileHover={{ y: -6 }}
              className="flex gap-4 p-5 rounded-xl border border-transparent hover:border-primary/20 hover:bg-background/70 transition-colors"
            >
              <div className="w-10 h-10 shrink-0 rounded-lg bg-primary/10 flex items-center justify-center">
                <f.icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}