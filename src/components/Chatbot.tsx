import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send } from "lucide-react";
import { RESTAURANT, isOpenNow } from "@/lib/restaurant";

type Msg = { from: "bot" | "user"; text: string };

const QUICK = [
  "What are your timings?",
  "Where are you located?",
  "How do I book a table?",
  "Do you have a menu?",
  "Is parking available?",
];

function answer(q: string): string {
  const t = q.toLowerCase();
  if (t.includes("tim") || t.includes("hour") || t.includes("open")) {
    const open = isOpenNow();
    const today = RESTAURANT.hours[new Date().getDay() === 0 ? 6 : new Date().getDay() - 1];
    return `We're ${open ? "open now! ✨" : "currently closed."} Today's hours: ${today.open} – ${today.close}. We're open all 7 days a week.`;
  }
  if (t.includes("locat") || t.includes("address") || t.includes("where")) return `We're at: ${RESTAURANT.address}. Tap "Find us" in the Contact section for directions.`;
  if (t.includes("book") || t.includes("reserve") || t.includes("table")) return "Easy! Scroll to the Reserve section, fill the form, and we'll confirm on WhatsApp within minutes.";
  if (t.includes("menu") || t.includes("food") || t.includes("dish")) return "We serve North Indian, Indo-Chinese, Fast Food, Beverages and Desserts — all 100% vegetarian, cooked in pure desi ghee. Check the Menu section!";
  if (t.includes("park")) return "Yes, free valet parking is available right outside the cafe.";
  if (t.includes("veg") || t.includes("non")) return "We're 100% pure vegetarian — no eggs, no meat. Every dish.";
  if (t.includes("deliver") || t.includes("order")) return "Add items to your cart from the Menu — then tap the floating cart button to place your order via WhatsApp. ETA: 35–45 min.";
  if (t.includes("price") || t.includes("cost")) return "Most mains are ₹199–₹329. Average meal for two: ~₹700. Family combos start at ₹999.";
  if (t.includes("hi") || t.includes("hello") || t.includes("hey")) return "Hi there! 👋 I'm Anya, Anantra's virtual host. Ask me anything about timings, menu, bookings, or location.";
  return "I'm not sure about that yet — but you can reach our team on WhatsApp at " + RESTAURANT.phone + " for anything specific!";
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    { from: "bot", text: "Hi! I'm Anya 👋 — your Anantra host. Ask me anything!" },
  ]);
  const [input, setInput] = useState("");

  const send = (text: string) => {
    if (!text.trim()) return;
    setMsgs((m) => [...m, { from: "user", text }, { from: "bot", text: answer(text) }]);
    setInput("");
  };

  return (
    <>
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Open chat"
        className="fixed bottom-6 left-6 z-40 inline-flex items-center justify-center h-14 w-14 rounded-full bg-gradient-gold text-primary-foreground shadow-glow hover:scale-110 transition-transform"
      >
        {open ? <X className="h-6 w-6" /> : <MessageSquare className="h-6 w-6" />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 left-6 z-40 w-[calc(100vw-3rem)] sm:w-[360px] max-h-[70vh] flex flex-col rounded-2xl glass shadow-card overflow-hidden"
          >
            <header className="bg-gradient-gold text-primary-foreground px-4 py-3 flex items-center gap-3">
              <div className="h-9 w-9 rounded-full bg-card/30 inline-flex items-center justify-center font-display">A</div>
              <div>
                <div className="font-semibold text-sm">Anya · Anantra Host</div>
                <div className="text-[11px] opacity-80 flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-300 animate-pulse" /> Online
                </div>
              </div>
            </header>
            <div className="flex-1 overflow-y-auto p-3 space-y-2">
              {msgs.map((m, i) => (
                <div key={i} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[80%] rounded-2xl px-3 py-2 text-sm ${m.from === "user" ? "bg-gradient-gold text-primary-foreground" : "bg-card border border-border"}`}>
                    {m.text}
                  </div>
                </div>
              ))}
              <div className="flex flex-wrap gap-1.5 pt-2">
                {QUICK.map((q) => (
                  <button key={q} onClick={() => send(q)} className="rounded-full glass px-2.5 py-1 text-[11px] hover:bg-card">
                    {q}
                  </button>
                ))}
              </div>
            </div>
            <form
              onSubmit={(e) => { e.preventDefault(); send(input); }}
              className="border-t border-border p-2 flex gap-2"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a message…"
                className="flex-1 bg-background/60 border border-border rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50"
              />
              <button type="submit" aria-label="Send" className="h-9 w-9 rounded-full bg-gradient-gold inline-flex items-center justify-center text-primary-foreground">
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
