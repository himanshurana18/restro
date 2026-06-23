import { useForm } from "react-hook-form";
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Send } from "lucide-react";
import toast from "react-hot-toast";
import { RESTAURANT, isOpenNow, waLink } from "@/lib/restaurant";

export default function Contact() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<{ name: string; contact: string; message: string }>();
  const open = isOpenNow();

  const onSubmit = (d: any) => {
    const msg = `Hi Anantra! I'm ${d.name} (${d.contact}). ${d.message}`;
    window.open(waLink(msg), "_blank");
    toast.success("Opening WhatsApp…", {
      style: { background: "var(--card)", color: "var(--foreground)", border: "1px solid var(--border)" },
    });
    reset();
  };

  return (
    <section id="contact" className="section-pad">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <span className="font-script text-2xl text-gold">Find us</span>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl lg:text-6xl font-semibold">
            Visit <span className="text-gradient-gold">Anantra</span>
          </h2>
        </div>

        <div className="mt-12 grid lg:grid-cols-2 gap-8">
          {/* Info + form */}
          <div className="space-y-6">
            <div className="glass rounded-2xl p-6 space-y-5">
              <div className="flex items-start gap-3">
                <div className="h-10 w-10 rounded-xl bg-gradient-gold inline-flex items-center justify-center text-primary-foreground shrink-0"><MapPin className="h-4 w-4" /></div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">Address</div>
                  <div className="mt-0.5">{RESTAURANT.address}</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="h-10 w-10 rounded-xl bg-gradient-gold inline-flex items-center justify-center text-primary-foreground shrink-0"><Phone className="h-4 w-4" /></div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">Phone</div>
                  <a href={`tel:${RESTAURANT.phone}`} className="mt-0.5 hover:text-gold">{RESTAURANT.phone}</a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="h-10 w-10 rounded-xl bg-gradient-gold inline-flex items-center justify-center text-primary-foreground shrink-0"><Mail className="h-4 w-4" /></div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">Email</div>
                  <a href={`mailto:${RESTAURANT.email}`} className="mt-0.5 hover:text-gold">{RESTAURANT.email}</a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="h-10 w-10 rounded-xl bg-gradient-gold inline-flex items-center justify-center text-primary-foreground shrink-0"><Clock className="h-4 w-4" /></div>
                <div className="flex-1">
                  <div className="text-xs uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                    Working Hours
                    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${open ? "bg-emerald-500/15 text-emerald-400" : "bg-destructive/15 text-destructive"}`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${open ? "bg-emerald-500 animate-pulse" : "bg-destructive"}`} />
                      {open ? "Open now" : "Closed"}
                    </span>
                  </div>
                  <table className="mt-2 w-full text-sm">
                    <tbody>
                      {RESTAURANT.hours.map((h) => (
                        <tr key={h.day} className="border-t border-border/40">
                          <td className="py-1.5 text-muted-foreground">{h.day}</td>
                          <td className="py-1.5 text-right tabular-nums">{h.open} – {h.close}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <a href={RESTAURANT.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="h-10 w-10 rounded-full glass inline-flex items-center justify-center hover:bg-card"><Instagram className="h-4 w-4 text-gold" /></a>
                <a href={RESTAURANT.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="h-10 w-10 rounded-full glass inline-flex items-center justify-center hover:bg-card"><Facebook className="h-4 w-4 text-gold" /></a>
                <a href={RESTAURANT.mapsUrl} target="_blank" rel="noreferrer" aria-label="Google Maps" className="h-10 w-10 rounded-full glass inline-flex items-center justify-center hover:bg-card"><MapPin className="h-4 w-4 text-gold" /></a>
              </div>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="glass rounded-2xl p-6 space-y-4">
              <h3 className="font-display text-xl">Quick Message</h3>
              <input {...register("name", { required: "Name required" })} placeholder="Your name" className="contact-input" />
              {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
              <input {...register("contact", { required: "Phone or email required" })} placeholder="Phone or email" className="contact-input" />
              {errors.contact && <p className="text-xs text-destructive">{errors.contact.message}</p>}
              <textarea {...register("message", { required: "Message required" })} placeholder="How can we help?" rows={3} className="contact-input resize-none" />
              {errors.message && <p className="text-xs text-destructive">{errors.message.message}</p>}
              <button type="submit" className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-gold px-5 py-3 font-semibold text-primary-foreground shadow-glow hover:scale-[1.01] transition-transform">
                <Send className="h-4 w-4" /> Send Message
              </button>
            </form>
          </div>

          {/* Map */}
          <div className="rounded-3xl overflow-hidden ring-1 ring-border min-h-[420px] lg:min-h-full">
            <iframe
              title="Anantra Cafe location"
              src={RESTAURANT.mapsEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full min-h-[420px] grayscale-[15%] contrast-110"
              style={{ border: 0 }}
            />
          </div>
        </div>
      </div>

      <style>{`
        .contact-input {
          width: 100%;
          background: color-mix(in oklab, var(--background) 60%, transparent);
          border: 1px solid var(--border);
          border-radius: 0.75rem;
          padding: 0.75rem 1rem;
          color: var(--foreground);
          font-size: 0.9rem;
        }
        .contact-input:focus { outline: none; border-color: var(--gold); box-shadow: 0 0 0 3px color-mix(in oklab, var(--gold) 25%, transparent); }
        .contact-input::placeholder { color: var(--muted-foreground); }
      `}</style>
    </section>
  );
}
