import { MessageCircle } from "lucide-react";
import { waLink } from "@/lib/restaurant";

export default function FloatingWhatsApp() {
  return (
    <a
      href={waLink("Hi Anantra! I'd like to know more.")}
      target="_blank" rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-24 right-6 z-40 inline-flex items-center justify-center h-14 w-14 rounded-full bg-emerald-500 text-white shadow-glow hover:scale-110 transition-transform animate-glow-pulse"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  );
}
