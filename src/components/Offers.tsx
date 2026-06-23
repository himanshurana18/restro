import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Gift, Tag, Clock } from "lucide-react";
import { offers } from "@/data/menuData";
import toast from "react-hot-toast";

function useCountdown(endsAt?: number) {
  const [mounted, setMounted] = useState(false);
  const [now, setNow] = useState(0);
  useEffect(() => {
    if (!endsAt) return;
    setMounted(true);
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [endsAt]);
  if (!endsAt || !mounted) return null;
  const diff = Math.max(0, endsAt - now);
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  return { d, h, m, s };
}

function OfferCard({ o, idx }: { o: typeof offers[number]; idx: number }) {
  const cd = useCountdown(o.endsAt);
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: idx * 0.1 }}
      className="group relative glass rounded-3xl p-7 overflow-hidden hover-lift"
    >
      <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-gradient-gold opacity-20 blur-2xl group-hover:opacity-40 transition-opacity" />
      <div className="relative">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-gold text-primary-foreground shadow-glow">
          <Gift className="h-5 w-5" />
        </div>
        <h3 className="mt-4 font-display text-2xl">{o.title}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{o.desc}</p>

        <div className="mt-4 inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 text-xs">
          <Tag className="h-3 w-3 text-gold" /> Code: <span className="font-mono font-semibold text-gold">{o.code}</span>
        </div>

        {cd && (
          <div className="mt-5 grid grid-cols-4 gap-2">
            {[
              { v: cd.d, l: "Days" },
              { v: cd.h, l: "Hrs" },
              { v: cd.m, l: "Min" },
              { v: cd.s, l: "Sec" },
            ].map((x) => (
              <div key={x.l} className="rounded-xl bg-background/60 py-2 text-center border border-border">
                <div className="font-display text-lg text-gold tabular-nums">{String(x.v).padStart(2, "0")}</div>
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{x.l}</div>
              </div>
            ))}
          </div>
        )}

        <button
          onClick={() => {
            navigator.clipboard?.writeText(o.code);
            toast.success(`Code "${o.code}" copied!`, {
              style: { background: "var(--card)", color: "var(--foreground)", border: "1px solid var(--border)" },
              iconTheme: { primary: "var(--gold)", secondary: "var(--card)" },
            });
          }}
          className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-gold px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow hover:scale-[1.02] transition-transform"
        >
          Claim Offer
        </button>
      </div>
    </motion.div>
  );
}

export default function Offers() {
  return (
    <section id="offers" className="section-pad">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <span className="font-script text-2xl text-gold inline-flex items-center gap-2">
            <Clock className="h-4 w-4" /> Limited time
          </span>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl lg:text-6xl font-semibold">
            Sweet <span className="text-gradient-gold">deals</span> for you
          </h2>
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {offers.map((o, i) => (<OfferCard key={o.id} o={o} idx={i} />))}
        </div>
      </div>
    </section>
  );
}
