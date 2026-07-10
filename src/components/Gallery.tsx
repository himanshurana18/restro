import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Instagram, X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import heroImg from "@/assets/hero-interior.jpeg";
import Img from "@/assets/interior.jpeg";
import paneerImg from "@/assets/dish-paneer.jpeg";
import chineseImg from "@/assets/dish-chinese.jpg";
import pizzaImg from "@/assets/dish-pizza.jpg";
import drinksImg from "@/assets/dish-drinks.jpg";
import dessertImg from "@/assets/dish-dessert.jpg";
import foodHero from "@/assets/food-hero.jpg.asset.json";
import event1 from "@/assets/event1.jpeg";
import event2 from "@/assets/event2.jpeg";
import event3 from "@/assets/event3.jpeg";

const items = [
  { src: event1, cat: "Events" },
  { src: event2, cat: "Events" },
  { src: event3, cat: "Events" },
  { src: heroImg, cat: "Ambience" },
  { src: Img, cat: "Ambience" },
  { src: paneerImg, cat: "Food" },
  { src: chineseImg, cat: "Food" },
  { src: pizzaImg, cat: "Food" },
  { src: drinksImg, cat: "Food" },
  { src: dessertImg, cat: "Food" },
  { src: foodHero.url, cat: "Events" },
  { src: heroImg, cat: "Ambience" },
  { src: drinksImg, cat: "Events" },
];

const cats = ["All", "Food", "Ambience", "Events"];

export default function Gallery() {
  const [filter, setFilter] = useState("All");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const visible = filter === "All" ? items : items.filter((i) => i.cat === filter);

  const next = () => setLightbox((v) => (v === null ? null : (v + 1) % visible.length));
  const prev = () =>
    setLightbox((v) => (v === null ? null : (v - 1 + visible.length) % visible.length));

  return (
    <section id="gallery" className="section-pad">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <span className="font-script text-2xl text-gold">Gallery</span>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl lg:text-6xl font-semibold">
            A peek <span className="text-gradient-gold">inside Anantra</span>
          </h2>
        </div>

        <div className="mt-8 flex gap-2 justify-center flex-wrap">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
                filter === c ? "bg-gradient-gold text-primary-foreground shadow-glow" : "glass"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <motion.div layout className="mt-10 columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          <AnimatePresence>
            {visible.map((it, i) => (
              <motion.button
                key={`${filter}-${i}`}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: i * 0.04 }}
                onClick={() => setLightbox(i)}
                className="group relative block w-full break-inside-avoid rounded-2xl overflow-hidden ring-1 ring-border hover-lift"
              >
                <img
                  src={it.src}
                  alt={it.cat}
                  loading="lazy"
                  className="w-full h-auto transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-4">
                  <span className="text-xs uppercase tracking-widest text-gold">{it.cat}</span>
                  <ZoomIn className="h-5 w-5 text-gold" />
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-12 text-center">
          <a
            href="https://instagram.com/anantra_cafe"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full glass px-6 py-3 font-semibold hover:bg-card"
          >
            <Instagram className="h-4 w-4 text-gold" /> Follow us @anantra_cafe
          </a>
        </div>
      </div>

      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <button
              onClick={(e) => {
                e.stopPropagation();
                setLightbox(null);
              }}
              aria-label="Close"
              className="absolute top-6 right-6 h-12 w-12 rounded-full glass inline-flex items-center justify-center"
            >
              <X />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label="Previous"
              className="absolute left-4 md:left-8 h-12 w-12 rounded-full glass inline-flex items-center justify-center"
            >
              <ChevronLeft />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label="Next"
              className="absolute right-4 md:right-8 h-12 w-12 rounded-full glass inline-flex items-center justify-center"
            >
              <ChevronRight />
            </button>
            <motion.img
              key={lightbox}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              src={visible[lightbox].src}
              alt=""
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] max-w-[90vw] rounded-2xl shadow-glow"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
