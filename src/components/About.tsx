import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef } from "react";
import { Leaf, Flame, Sparkles, Heart } from "lucide-react";
import heroImg from "@/assets/hero-interior.jpeg";
import paneerImg from "@/assets/dish-paneer.jpg";
import drinksImg from "@/assets/dish-drinks.jpg";

const highlights = [
  {
    icon: Leaf,
    title: "100% Vegetarian",
    desc: "Every dish, every sauce — pure veg, no exceptions.",
  },
  { icon: Flame, title: "Pure Desi Ghee", desc: "Traditional cooking in real, slow-churned ghee." },
  {
    icon: Sparkles,
    title: "Fresh Ingredients",
    desc: "Sourced daily from local farms & spice markets.",
  },
  {
    icon: Heart,
    title: "Cozy Ambience",
    desc: "Warm lighting, plush seating, Instagram-worthy corners.",
  },
];

const stats = [
  { value: 25000, suffix: "+", label: "Dishes Served" },
  { value: 8500, suffix: "+", label: "Happy Guests" },
  { value: 5, suffix: " yrs", label: "Of Flavor" },
  { value: 60, suffix: "+", label: "Table Capacity" },
];

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const mv = useMotionValue(0);
  const rounded = useTransform(mv, (v) => `${Math.floor(v).toLocaleString()}${suffix}`);
  useEffect(() => {
    if (inView) animate(mv, to, { duration: 2, ease: "easeOut" });
  }, [inView, mv, to]);
  return <motion.span ref={ref}>{rounded}</motion.span>;
}

export default function About() {
  return (
    <section id="about" className="section-pad relative">
      <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
        >
          <span className="font-script text-2xl text-gold">Our Story</span>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight">
            A modern cafe with a <span className="text-gradient-gold">soulful heart</span>
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            Born from a love for honest food and warm gatherings, Anantra is more than a cafe — it's
            a feeling. We bring together the comfort of grandma's kitchen and the energy of a modern
            city space, served on every plate. From slow-simmered Dal Makhani in pure desi ghee to
            wok-fired Hakka Noodles and the creamiest mocktails — every detail is curated to make
            your visit unforgettable.
          </p>

          <div className="mt-8 grid sm:grid-cols-2 gap-4">
            {highlights.map((h, i) => (
              <motion.div
                key={h.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="group glass rounded-2xl p-5 hover-lift"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-gold text-primary-foreground shadow-glow">
                  <h.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-3 font-display text-lg">{h.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">{h.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Collage */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="relative h-[520px] lg:h-[600px]"
        >
          <div className="absolute top-0 left-0 w-3/5 h-2/3 rounded-3xl overflow-hidden shadow-card ring-1 ring-gold/20">
            <img
              src={heroImg}
              alt="Interior"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="absolute bottom-0 right-0 w-2/3 h-1/2 rounded-3xl overflow-hidden shadow-card ring-1 ring-gold/20 animate-float">
            <img
              src={paneerImg}
              alt="Signature dish"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="absolute top-1/3 right-4 w-32 h-32 rounded-2xl overflow-hidden shadow-glow ring-2 ring-gold/40 hidden sm:block">
            <img
              src={drinksImg}
              alt="Beverages"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="absolute -bottom-4 left-4 glass rounded-2xl px-5 py-3 shadow-glow">
            <div className="text-2xl font-display text-gradient-gold">4.7 ★</div>
            <div className="text-xs text-muted-foreground">2,400+ Google Reviews</div>
          </div>
        </motion.div>
      </div>

      <div className="mx-auto max-w-7xl mt-20 grid grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s) => (
          <div key={s.label} className="glass rounded-2xl p-6 text-center hover-lift">
            <div className="font-display text-3xl sm:text-4xl text-gradient-gold">
              <Counter to={s.value} suffix={s.suffix} />
            </div>
            <div className="mt-2 text-xs sm:text-sm uppercase tracking-[0.18em] text-muted-foreground">
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
