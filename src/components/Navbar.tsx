import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu as MenuIcon, X, UtensilsCrossed } from "lucide-react";
import logo from "@/assets/logo.jpg.asset.json";

const NAV = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Order", href: "#order" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      // find active section
      const sections = NAV.map((n) => document.querySelector(n.href));
      const y = window.scrollY + 120;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = sections[i] as HTMLElement | null;
        if (el && el.offsetTop <= y) {
          setActive(NAV[i].href.replace("#", ""));
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled ? "glass-strong py-3" : "bg-transparent py-5"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <a href="#home" className="flex items-center gap-3 group">
            <span className="relative inline-flex h-11 w-11 items-center justify-center rounded-full bg-gradient-gold shadow-glow overflow-hidden ring-1 ring-gold/40">
              {/* <img
                src={logo.url}
                alt="Anantra logo"
                className="h-full w-full object-cover opacity-90"
              /> */}
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-display text-lg sm:text-xl font-semibold text-gradient-gold">
                Anantra
              </span>
              <span className="text-[10px] sm:text-xs uppercase tracking-[0.18em] text-muted-foreground">
                Cafe & Kitchen
              </span>
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-1">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="relative px-3 py-2 text-sm font-medium text-foreground/80 hover:text-foreground transition-colors group"
              >
                {n.label}
                <span
                  className={`absolute left-3 right-3 -bottom-0.5 h-px bg-gradient-gold origin-left transition-transform duration-300 ${
                    active === n.href.replace("#", "")
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#book"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-gradient-gold px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow hover:scale-105 transition-transform"
            >
              <UtensilsCrossed className="h-4 w-4" />
              Book a Table
            </a>
            <button
              aria-label="Open menu"
              onClick={() => setOpen(true)}
              className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-full glass"
            >
              <MenuIcon className="h-5 w-5 text-gold" />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 220 }}
              className="fixed top-0 right-0 z-[70] h-full w-[82%] max-w-sm bg-card border-l border-border p-6 flex flex-col lg:hidden"
            >
              <div className="flex items-center justify-between mb-8">
                <span className="font-display text-xl text-gradient-gold">Anantra</span>
                <button
                  aria-label="Close menu"
                  onClick={() => setOpen(false)}
                  className="h-10 w-10 rounded-full glass inline-flex items-center justify-center"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="flex flex-col gap-1">
                {NAV.map((n, i) => (
                  <motion.a
                    key={n.href}
                    href={n.href}
                    onClick={() => setOpen(false)}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i }}
                    className="py-3 px-3 rounded-lg text-lg font-medium hover:bg-muted hover:text-gold transition-colors"
                  >
                    {n.label}
                  </motion.a>
                ))}
              </nav>
              <a
                href="#book"
                onClick={() => setOpen(false)}
                className="mt-auto inline-flex justify-center items-center gap-2 rounded-full bg-gradient-gold px-5 py-3 font-semibold text-primary-foreground"
              >
                <UtensilsCrossed className="h-4 w-4" /> Book a Table
              </a>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
