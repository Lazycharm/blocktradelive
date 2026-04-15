import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Zap, Star, CheckCircle, Sparkles, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy pt-20 pb-0 lg:pt-24">
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "40px 40px",
        }}
      />
      <div className="absolute top-0 right-0 w-[700px] h-[700px] bg-primary/10 rounded-full blur-[140px] -translate-y-1/3 translate-x-1/4 animate-float-slower" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[100px] animate-float-soft" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div variants={container} initial="hidden" animate="show" className="py-12 lg:py-20">
            <motion.div variants={item} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/15 border border-primary/25 mb-6 backdrop-blur-sm">
              <Zap className="w-3.5 h-3.5 text-primary" />
              <span className="text-xs font-semibold text-primary">The Global Social Media Growth Platform</span>
            </motion.div>

            <motion.h1 variants={item} className="text-4xl sm:text-5xl lg:text-[56px] font-extrabold text-white leading-[1.08] tracking-tight">
              Grow Your
              <span className="block bg-gradient-to-r from-primary to-blue-300 bg-clip-text text-transparent">Social Media</span>
              Instantly.
            </motion.h1>

            <motion.p variants={item} className="mt-5 text-lg text-white/60 max-w-lg leading-relaxed">
              Buy followers, likes, views and more for Instagram, TikTok, YouTube, Snapchat and websites with a faster, more trusted ordering experience.
            </motion.p>

            <motion.div variants={item} className="mt-4 flex flex-wrap gap-3 text-sm text-white/60">
              {["Instant Delivery", "Secure Payments", "24/7 Support", "Local Currency"].map((t) => (
                <span key={t} className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 backdrop-blur-sm">
                  <CheckCircle className="w-3.5 h-3.5 text-primary" />
                  {t}
                </span>
              ))}
            </motion.div>

            <motion.div variants={item} className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link to="/auth">
                <Button size="lg" className="h-12 px-8 text-base font-bold rounded-xl shadow-lg shadow-primary/25 hover:scale-[1.02] transition-transform">
                  Start Now — Free
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
              <Link to="/services">
                <Button size="lg" variant="outline" className="h-12 px-8 text-base font-semibold rounded-xl border-white/20 text-white hover:bg-white/10 hover:text-white bg-transparent">
                  Browse Services
                </Button>
              </Link>
            </motion.div>

            <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-4">
              <div className="flex -space-x-2">
                {[
                  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=40&h=40&fit=crop&crop=face",
                  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=40&h=40&fit=crop&crop=face",
                  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop&crop=face",
                  "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=40&h=40&fit=crop&crop=face",
                ].map((src, i) => (
                  <img key={i} src={src} alt="" className="w-8 h-8 rounded-full border-2 border-navy object-cover" />
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-xs text-white/40 mt-0.5">Trusted by 50,000+ marketers and agencies</p>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="hidden lg:flex justify-end items-end"
          >
            <div className="relative w-full max-w-[520px]">
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -left-8 top-12 z-10 bg-card/95 border border-border rounded-xl shadow-xl px-4 py-3 flex items-center gap-3 backdrop-blur-sm"
              >
                <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                  <Zap className="w-4 h-4 text-emerald-500" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Order Delivered</div>
                  <div className="text-sm font-bold text-foreground">10,000 Followers ✓</div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -right-4 top-40 z-10 bg-card/95 border border-border rounded-xl shadow-xl px-4 py-3 backdrop-blur-sm"
              >
                <div className="text-xs text-muted-foreground mb-1">Starting from</div>
                <div className="text-xl font-extrabold text-primary">AED 8</div>
              </motion.div>

              <motion.div
                animate={{ scale: [1, 1.02, 1] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                className="absolute left-8 bottom-8 z-10 rounded-xl border border-emerald-400/20 bg-emerald-500/10 px-4 py-3 text-white backdrop-blur-sm"
              >
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <ShieldCheck className="w-4 h-4 text-emerald-300" />
                  Secure growth flow
                </div>
                <div className="mt-1 text-xs text-white/70">Safe checkout • live tracking • support</div>
              </motion.div>

              <motion.img
                src="https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=800&q=80"
                alt="Social Media Growth Dashboard"
                className="w-full rounded-t-2xl shadow-2xl shadow-black/40 object-cover"
                style={{ height: 480 }}
                whileHover={{ scale: 1.01 }}
              />
              <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-navy to-transparent rounded-b-2xl" />
            </div>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.6 }} className="grid grid-cols-2 sm:grid-cols-4 gap-6 py-8 border-t border-white/5 mt-4">
          {[
            { value: "5,000+", label: "Services Available" },
            { value: "< 5 min", label: "Avg. Delivery" },
            { value: "99.9%", label: "Uptime" },
            { value: "24/7", label: "Support" },
          ].map((stat) => (
            <div key={stat.label} className="text-center rounded-xl border border-white/5 bg-white/[0.03] px-3 py-4 backdrop-blur-sm">
              <div className="text-2xl font-bold text-white">{stat.value}</div>
              <div className="text-sm text-white/40 mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        <div className="pb-8 flex flex-wrap gap-3 text-xs text-white/45 uppercase tracking-[0.2em]">
          <span className="flex items-center gap-2"><Sparkles className="w-3.5 h-3.5 text-primary" />Fast onboarding</span>
          <span>Transparent pricing</span>
          <span>Agency-grade trust</span>
        </div>
      </div>
    </section>
  );
}