import { motion } from "framer-motion";
import { ChevronDown, Leaf, Sparkles } from "lucide-react";
import heroImg from "@/assets/hero-interior.jpeg";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Cozy cafe interior"
          className="h-full w-full object-cover scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/85 via-background/55 to-background" />
        <div className="absolute inset-0 bg-gradient-radial-gold opacity-60" />
      </div>

      {/* Floating ambient orbs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-20 -left-20 h-80 w-80 rounded-full bg-gold/15 blur-3xl animate-float" />
        <div
          className="absolute bottom-10 right-0 h-96 w-96 rounded-full bg-accent/15 blur-3xl animate-float"
          style={{ animationDelay: "1.5s" }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center pt-24 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs sm:text-sm text-gold-soft animate-glow-pulse"
        >
          <Leaf className="h-3.5 w-3.5" />
          100% Vegetarian
          <span className="h-1 w-1 rounded-full bg-gold/60" />
          Pure Desi Ghee
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="mt-6 font-display text-5xl sm:text-7xl md:text-8xl font-bold leading-[1.05]"
        >
          <span className="block text-foreground">Taste the</span>
          <span className="block text-gradient-gold">Anantra</span>
          <span className="block font-script text-3xl sm:text-5xl text-cream/90 mt-2">
            experience
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mt-6 text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto"
        >
          A vegetarian multi-cuisine cafe where every dish is crafted with love, pure desi ghee, and
          a sprinkle of magic. From soulful North Indian to fiery Indo-Chinese — your new favourite
          table awaits.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#menu"
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-gold px-8 py-4 font-semibold text-primary-foreground shadow-glow hover:scale-105 transition-transform"
          >
            <Sparkles className="h-4 w-4" /> Explore Menu
          </a>
          <a
            href="#book"
            className="inline-flex items-center gap-2 rounded-full glass px-8 py-4 font-semibold text-foreground hover:bg-card transition-colors"
          >
            Reserve a Table
          </a>
        </motion.div>
      </div>

      <a
        href="#about"
        aria-label="Scroll down"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 inline-flex flex-col items-center gap-2 text-muted-foreground hover:text-gold transition-colors"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">scroll</span>
        <ChevronDown className="h-5 w-5 animate-bounce-slow" />
      </a>
    </section>
  );
}
