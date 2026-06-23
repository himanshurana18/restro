import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { menu } from "@/data/menuData";

export default function TodaySpecial() {
  // Deterministic: rotate by day-of-year
  const today = new Date();
  const dayIndex = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000);
  const specials = menu.filter((m) => m.tags?.includes("Chef's Special"));
  const pick = specials[dayIndex % specials.length];

  return (
    <section className="px-4 sm:px-6 lg:px-8 -mt-6 relative z-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mx-auto max-w-5xl glass rounded-2xl shadow-glow overflow-hidden grid sm:grid-cols-[180px,1fr] gap-0"
      >
        <div className="aspect-square sm:aspect-auto sm:h-full">
          <img src={pick.image} alt={pick.name} loading="lazy" className="h-full w-full object-cover" />
        </div>
        <div className="p-5 sm:p-6 flex flex-col justify-center">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-gold">
            <Sparkles className="h-3.5 w-3.5" /> Today's Special
          </div>
          <h3 className="mt-2 font-display text-2xl sm:text-3xl">{pick.name}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{pick.desc}</p>
          <div className="mt-3 flex items-center gap-4">
            <span className="font-display text-2xl text-gradient-gold">₹{pick.price}</span>
            <a href="#menu" className="text-sm text-gold hover:underline">See full menu →</a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
