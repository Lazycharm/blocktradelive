import { motion, useScroll, useSpring } from "framer-motion";
import HomeNav from "../components/home/HomeNav";
import Hero from "../components/home/Hero";
import WhyChooseUs from "../components/home/WhyChooseUs";
import ServiceCategories from "../components/home/ServiceCategories";
import HowItWorks from "../components/home/HowItWorks";
import Features from "../components/home/Features";
import Stats from "../components/home/Stats";
import FAQ from "../components/home/FAQ";
import CTASection from "../components/home/CTASection";
import Footer from "../components/home/Footer";

export default function Home() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <div className="min-h-screen bg-background relative overflow-x-clip">
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-[70] h-1 origin-left bg-gradient-to-r from-primary via-cyan-400 to-violet-500"
      />

      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute left-[-6rem] top-32 h-72 w-72 rounded-full bg-primary/10 blur-3xl animate-float-soft" />
        <div className="absolute right-[-8rem] top-24 h-80 w-80 rounded-full bg-cyan-400/10 blur-3xl animate-float-slower" />
        <div className="absolute left-[20%] bottom-10 h-56 w-56 rounded-full bg-violet-500/10 blur-3xl animate-glow-pulse" />
      </div>

      <div className="relative z-10">
        <HomeNav />
        <Hero />
        <WhyChooseUs />
        <ServiceCategories />
        <HowItWorks />
        <Features />
        <Stats />
        <FAQ />
        <CTASection />
        <Footer />
      </div>
    </div>
  );
}