import { motion } from "framer-motion";

export default function Stats() {
  const stats = [
    { value: "5,000+", label: "Active Services", desc: "Across all major platforms" },
    { value: "2.5M+", label: "Orders Completed", desc: "And counting every day" },
    { value: "< 5 min", label: "Average Delivery", desc: "For most services" },
    { value: "50K+", label: "Active Users", desc: "Trusted worldwide" },
  ];

  return (
    <motion.section initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, amount: 0.2 }} className="py-20 lg:py-28 bg-navy relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "40px 40px",
        }}
      />
      <div className="absolute top-10 left-10 h-40 w-40 rounded-full bg-primary/10 blur-3xl animate-float-soft" />
      <div className="absolute bottom-10 right-10 h-48 w-48 rounded-full bg-cyan-400/10 blur-3xl animate-float-slower" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">Platform Stats</p>
          <h2 className="text-3xl lg:text-4xl font-bold text-white tracking-tight">Numbers that speak for themselves</h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((s, index) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
              whileHover={{ y: -5 }}
              className="text-center rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-sm"
            >
              <div className="text-4xl lg:text-5xl font-bold text-white mb-2">{s.value}</div>
              <div className="text-base font-semibold text-white/80">{s.label}</div>
              <div className="text-sm text-white/40 mt-1">{s.desc}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}