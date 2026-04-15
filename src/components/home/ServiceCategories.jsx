import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const categories = [
  { name: "Instagram", color: "from-pink-500 to-purple-600", services: "2,500+", types: "Followers, Likes, Views, Comments, Stories, Reels" },
  { name: "TikTok", color: "from-cyan-400 to-blue-500", services: "800+", types: "Views, Followers, Likes, Shares, Live Views, Comments" },
  { name: "YouTube", color: "from-red-500 to-red-600", services: "1,200+", types: "Views, Subscribers, Likes, Comments, Watch Time" },
  { name: "Snapchat", color: "from-yellow-400 to-yellow-500", services: "150+", types: "Followers, Story Views, Spotlight Views" },
  { name: "Website Traffic", color: "from-emerald-500 to-teal-600", services: "200+", types: "Worldwide, GEO Targeted, SEO Organic, Google Referral" },
  { name: "Facebook", color: "from-blue-500 to-blue-700", services: "900+", types: "Page Likes, Followers, Post Likes, Views, Comments" },
  { name: "Twitter / X", color: "from-slate-600 to-slate-800", services: "400+", types: "Followers, Likes, Retweets, Views, Impressions" },
  { name: "Spotify & More", color: "from-green-500 to-green-700", services: "300+", types: "Plays, Followers, Telegram Members, LinkedIn & more" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function ServiceCategories() {
  return (
    <motion.section initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }} className="py-20 lg:py-28 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div variants={fadeUp} className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">Service Catalog</p>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground tracking-tight">Every platform. Every service.</h2>
          </div>
          <Link to="/services" className="flex items-center gap-2 text-primary font-medium hover:underline">
            View all services <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((cat, index) => (
            <motion.div
              key={cat.name}
              variants={fadeUp}
              transition={{ delay: index * 0.04 }}
              whileHover={{ y: -6, scale: 1.01 }}
            >
              <Link to="/services" className="group block relative overflow-hidden rounded-2xl border border-border bg-card hover:shadow-xl hover:shadow-primary/5 transition-all duration-300">
                <div className={`h-1.5 bg-gradient-to-r ${cat.color}`} />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-br from-primary/[0.03] to-transparent" />
                <div className="relative p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-semibold text-foreground">{cat.name}</h3>
                    <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-secondary text-muted-foreground">{cat.services}</span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{cat.types}</p>
                  <div className="mt-4 flex items-center gap-1 text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                    Browse services <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}