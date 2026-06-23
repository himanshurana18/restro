import { Instagram, Facebook, MapPin, Heart } from "lucide-react";
import { RESTAURANT } from "@/lib/restaurant";
import logo from "@/assets/logo.jpg.asset.json";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-border bg-card/60">
      <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
      <div className="mx-auto max-w-7xl px-6 py-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-gradient-gold overflow-hidden">
              <img src={logo.url} alt="" className="h-full w-full object-cover" />
            </span>
            <span className="font-display text-xl text-gradient-gold">Anantra</span>
          </div>
          <p className="mt-4 text-sm text-muted-foreground max-w-xs">{RESTAURANT.tagline} A 100% vegetarian multi-cuisine cafe in the heart of the city.</p>
          <div className="mt-4 flex gap-2">
            <a href={RESTAURANT.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="h-9 w-9 rounded-full glass inline-flex items-center justify-center"><Instagram className="h-4 w-4 text-gold" /></a>
            <a href={RESTAURANT.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="h-9 w-9 rounded-full glass inline-flex items-center justify-center"><Facebook className="h-4 w-4 text-gold" /></a>
            <a href={RESTAURANT.mapsUrl} target="_blank" rel="noreferrer" aria-label="Maps" className="h-9 w-9 rounded-full glass inline-flex items-center justify-center"><MapPin className="h-4 w-4 text-gold" /></a>
          </div>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-widest text-gold">Quick Links</h4>
          <ul className="mt-4 space-y-2 text-sm">
            {[["Home", "#home"], ["About", "#about"], ["Menu", "#menu"], ["Book", "#book"], ["Gallery", "#gallery"], ["Contact", "#contact"]].map(([l, h]) => (
              <li key={l}><a href={h} className="text-muted-foreground hover:text-gold transition-colors">{l}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-widest text-gold">Menu</h4>
          <ul className="mt-4 space-y-2 text-sm">
            {["North Indian", "Indo-Chinese", "Fast Food", "Beverages", "Desserts"].map((m) => (
              <li key={m}><a href="#menu" className="text-muted-foreground hover:text-gold transition-colors">{m}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-widest text-gold">Reach Us</h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>{RESTAURANT.address}</li>
            <li><a href={`tel:${RESTAURANT.phone}`} className="hover:text-gold">{RESTAURANT.phone}</a></li>
            <li><a href={`mailto:${RESTAURANT.email}`} className="hover:text-gold">{RESTAURANT.email}</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <div>© {year} Anantra Cafe & Kitchen. All rights reserved.</div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-gold">Privacy</a>
            <a href="#" className="hover:text-gold">Terms</a>
            <span className="inline-flex items-center gap-1">Made with <Heart className="h-3 w-3 fill-accent text-accent" /> for Anantra</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
