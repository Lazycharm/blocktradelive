import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CTASection() {
  return (
    <section className="py-20 lg:py-28 bg-background">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
      >
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card px-6 py-12 sm:px-10 lg:px-14 shadow-xl shadow-primary/5">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.06] via-transparent to-cyan-400/[0.06]" />
          <div className="absolute -top-10 left-10 h-24 w-24 rounded-full bg-primary/15 blur-2xl animate-glow-pulse" />
          <div className="absolute -bottom-10 right-10 h-28 w-28 rounded-full bg-cyan-400/15 blur-2xl animate-float-soft" />

          <div className="relative">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground tracking-tight">Ready to scale your social media?</h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              Join thousands of marketers, agencies, and resellers who trust our platform for reliable social media growth services.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/auth">
                <Button size="lg" className="h-12 px-8 text-base font-semibold rounded-xl hover:scale-[1.02] transition-transform">
                  Create Free Account
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
              <Link to="/services">
                <Button size="lg" variant="outline" className="h-12 px-8 text-base font-semibold rounded-xl">
                  Explore Services
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}