import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Coffee, Sparkles } from "lucide-react";

const KEY = "anantra_stamps_v1";

export default function LoyaltyCard() {
  const [stamps, setStamps] = useState(3);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setStamps(JSON.parse(raw));
    } catch {}
  }, []);
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(stamps)); } catch {} }, [stamps]);

  return (
    <section className="section-pad">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative glass rounded-3xl p-6 sm:p-10 overflow-hidden"
        >
          <div className="absolute -top-20 -right-20 h-60 w-60 rounded-full bg-gold/15 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-accent/15 blur-3xl" />
          <div className="relative grid lg:grid-cols-[1fr,auto] gap-6 items-center">
            <div>
              <span className="font-script text-2xl text-gold">Anantra Rewards</span>
              <h3 className="mt-1 font-display text-3xl sm:text-4xl">Collect 10 stamps. <span className="text-gradient-gold">Get a free meal.</span></h3>
              <p className="mt-2 text-sm text-muted-foreground">Show your card on every visit. Stamps auto-save on this device.</p>
              <div className="mt-5 flex items-center gap-4">
                <button onClick={() => setStamps((s) => Math.min(10, s + 1))} className="rounded-full bg-gradient-gold px-5 py-2 text-sm font-semibold text-primary-foreground shadow-glow hover:scale-105 transition-transform">+ Add stamp</button>
                <button onClick={() => setStamps(0)} className="text-xs text-muted-foreground hover:text-destructive">Reset</button>
              </div>
            </div>
            <div className="grid grid-cols-5 gap-2 sm:gap-3 max-w-xs">
              {Array.from({ length: 10 }).map((_, i) => {
                const filled = i < stamps;
                return (
                  <motion.div
                    key={i}
                    initial={false}
                    animate={{ scale: filled ? 1 : 0.96 }}
                    className={`aspect-square rounded-xl border-2 inline-flex items-center justify-center ${filled ? "bg-gradient-gold border-gold text-primary-foreground shadow-glow" : "border-dashed border-border bg-card/30 text-muted-foreground"}`}
                  >
                    {i === 9 ? <Sparkles className="h-5 w-5" /> : <Coffee className="h-4 w-4" />}
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
