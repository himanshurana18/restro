import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, Plus, Leaf, Crown, Flame } from "lucide-react";
import { categories, menu, type MenuItem } from "@/data/menuData";
import { useCart } from "@/components/CartContext";
import toast from "react-hot-toast";

export default function Menu() {
  const [active, setActive] = useState<(typeof categories)[number]>("North Indian");
  const [q, setQ] = useState("");
  const { add } = useCart();

  const items = useMemo(() => {
    const base = q.trim()
      ? menu.filter((m) => m.name.toLowerCase().includes(q.toLowerCase()) || (m.desc ?? "").toLowerCase().includes(q.toLowerCase()))
      : menu.filter((m) => m.category === active);
    return base;
  }, [active, q]);

  const handleAdd = (item: MenuItem) => {
    add(item);
    toast.success(`${item.name} added to cart`, {
      style: { background: "var(--card)", color: "var(--foreground)", border: "1px solid var(--border)" },
      iconTheme: { primary: "var(--gold)", secondary: "var(--card)" },
    });
  };

  return (
    <section id="menu" className="section-pad relative">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <span className="font-script text-2xl text-gold">Our Menu</span>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl lg:text-6xl font-semibold">
            Crafted with <span className="text-gradient-gold">love</span>, served with pride
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Explore signature dishes across five vibrant cuisines. Tap a dish to add it to your cart and order via WhatsApp.
          </p>
        </div>

        {/* Search */}
        <div className="mt-10 max-w-md mx-auto relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search dishes…"
            className="w-full rounded-full glass pl-11 pr-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/60"
          />
        </div>

        {/* Tabs */}
        {!q.trim() && (
          <div className="mt-8 flex gap-2 overflow-x-auto no-scrollbar pb-2 justify-start lg:justify-center">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`relative shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition-all ${
                  active === c
                    ? "bg-gradient-gold text-primary-foreground shadow-glow"
                    : "glass text-foreground/80 hover:text-foreground"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        )}

        {/* Grid */}
        <motion.div layout className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {items.length === 0 && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full text-center text-muted-foreground py-12"
              >
                No dishes match "{q}". Try another search.
              </motion.p>
            )}
            {items.map((item, i) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, delay: i * 0.03 }}
                className="group relative glass rounded-2xl overflow-hidden hover-lift"
              >
                {item.tags?.includes("Bestseller") && (
                  <div className="absolute top-3 left-3 z-10 bg-gradient-gold text-primary-foreground text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-glow">
                    ★ Bestseller
                  </div>
                )}
                {item.tags?.includes("Chef's Special") && (
                  <div className="absolute top-3 right-3 z-10 inline-flex items-center gap-1 bg-card/80 backdrop-blur text-gold text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border border-gold/30">
                    <Crown className="h-3 w-3" /> Chef's
                  </div>
                )}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-xl leading-tight flex items-center gap-2">
                        <span className="inline-flex h-4 w-4 items-center justify-center rounded-sm border-2 border-emerald-500">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        </span>
                        {item.name}
                        {item.tags?.includes("Spicy") && <Flame className="h-4 w-4 text-accent" />}
                      </h3>
                      <p className="mt-1.5 text-sm text-muted-foreground line-clamp-2">{item.desc}</p>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <div className="font-display text-2xl text-gradient-gold">₹{item.price}</div>
                    <button
                      onClick={() => handleAdd(item)}
                      data-cursor="hover"
                      className="inline-flex items-center gap-1.5 rounded-full bg-gradient-gold px-4 py-2 text-sm font-semibold text-primary-foreground shadow-glow hover:scale-105 transition-transform"
                    >
                      <Plus className="h-4 w-4" /> Add
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-10 text-center text-xs text-muted-foreground flex items-center justify-center gap-2">
          <Leaf className="h-3.5 w-3.5 text-emerald-500" />
          All dishes are 100% vegetarian. Prices are inclusive of taxes.
        </div>
      </div>
    </section>
  );
}
