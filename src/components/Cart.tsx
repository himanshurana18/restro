import { AnimatePresence, motion } from "framer-motion";
import { ShoppingBag, X, Plus, Minus, Trash2, MessageCircle } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/components/CartContext";
import { RESTAURANT, waLink } from "@/lib/restaurant";

export default function Cart() {
  const { lines, count, total, setQty, remove, clear, isOpen, openCart, closeCart } = useCart();
  const [mode, setMode] = useState<"delivery" | "takeaway">("delivery");

  const deliveryEta = mode === "delivery" ? "35–45 min" : "15–20 min";

  const sendWhatsApp = () => {
    if (!lines.length) return;
    const msg =
      `🍽️ *New Order — Anantra Cafe & Kitchen*\n\n` +
      lines.map((l) => `• ${l.item.name} × ${l.qty} — ₹${l.qty * l.item.price}`).join("\n") +
      `\n\n*Subtotal:* ₹${total}` +
      `\n*Mode:* ${mode === "delivery" ? "Delivery" : "Takeaway"}` +
      `\n*ETA:* ${deliveryEta}` +
      `\n\nPlease confirm my order. Thank you!`;
    window.open(waLink(msg), "_blank");
  };

  return (
    <>
      {/* Floating button */}
      <button
        onClick={openCart}
        aria-label="Open cart"
        className="fixed bottom-6 right-6 z-40 inline-flex items-center justify-center h-14 w-14 rounded-full bg-gradient-gold text-primary-foreground shadow-glow hover:scale-110 transition-transform"
      >
        <ShoppingBag className="h-6 w-6" />
        {count > 0 && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-1 -right-1 min-w-[22px] h-[22px] px-1 rounded-full bg-accent text-accent-foreground text-[11px] font-bold inline-flex items-center justify-center ring-2 ring-background"
          >
            {count}
          </motion.span>
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeCart}
              className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 220 }}
              className="fixed top-0 right-0 z-[90] h-full w-full max-w-md bg-card border-l border-border flex flex-col"
            >
              <header className="flex items-center justify-between p-5 border-b border-border">
                <h3 className="font-display text-xl">Your Order</h3>
                <button onClick={closeCart} aria-label="Close" className="h-10 w-10 rounded-full glass inline-flex items-center justify-center">
                  <X className="h-5 w-5" />
                </button>
              </header>

              <div className="p-5 flex gap-2">
                {(["delivery", "takeaway"] as const).map((m) => (
                  <button
                    key={m}
                    onClick={() => setMode(m)}
                    className={`flex-1 rounded-full px-4 py-2 text-sm font-semibold capitalize transition-all ${
                      mode === m ? "bg-gradient-gold text-primary-foreground shadow-glow" : "glass"
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>

              <div className="flex-1 overflow-y-auto px-5 pb-5 space-y-3">
                {lines.length === 0 && (
                  <div className="text-center py-16 text-muted-foreground">
                    <ShoppingBag className="h-10 w-10 mx-auto mb-3 opacity-50" />
                    <p>Your cart is empty.</p>
                    <p className="text-sm mt-1">Add dishes from the menu to get started.</p>
                  </div>
                )}
                {lines.map((l) => (
                  <motion.div
                    key={l.item.id}
                    layout
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="flex gap-3 glass rounded-xl p-3"
                  >
                    <img src={l.item.image} alt={l.item.name} className="h-16 w-16 rounded-lg object-cover" loading="lazy" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-medium text-sm truncate">{l.item.name}</h4>
                        <button onClick={() => remove(l.item.id)} aria-label="Remove" className="text-muted-foreground hover:text-destructive">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="text-xs text-muted-foreground">₹{l.item.price} each</div>
                      <div className="mt-2 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-full glass">
                          <button onClick={() => setQty(l.item.id, l.qty - 1)} className="h-8 w-8 inline-flex items-center justify-center"><Minus className="h-3.5 w-3.5" /></button>
                          <span className="w-6 text-center text-sm">{l.qty}</span>
                          <button onClick={() => setQty(l.item.id, l.qty + 1)} className="h-8 w-8 inline-flex items-center justify-center"><Plus className="h-3.5 w-3.5" /></button>
                        </div>
                        <div className="font-semibold text-sm text-gold">₹{l.qty * l.item.price}</div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <footer className="border-t border-border p-5 space-y-3">
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>Estimated {mode} time</span>
                  <span className="text-foreground font-medium">{deliveryEta}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Subtotal</span>
                  <span className="font-display text-2xl text-gradient-gold">₹{total}</span>
                </div>
                <button
                  onClick={sendWhatsApp}
                  disabled={!lines.length}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-gold px-5 py-3.5 font-semibold text-primary-foreground shadow-glow disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.02] transition-transform"
                >
                  <MessageCircle className="h-4 w-4" /> Place Order via WhatsApp
                </button>
                {lines.length > 0 && (
                  <button onClick={clear} className="w-full text-xs text-muted-foreground hover:text-destructive">Clear cart</button>
                )}
                <p className="text-[11px] text-center text-muted-foreground">
                  We'll confirm your order on WhatsApp at {RESTAURANT.phone}
                </p>
              </footer>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
