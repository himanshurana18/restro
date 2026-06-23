import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import confetti from "canvas-confetti";
import { Calendar, Clock, Users, Phone, User, MessageSquare, CheckCircle2, MessageCircle } from "lucide-react";
import { waLink } from "@/lib/restaurant";

type Form = {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  notes?: string;
};

const slots = ["12:00", "13:00", "14:00", "18:00", "19:00", "20:00", "21:00", "22:00"];

export default function BookTable() {
  const { register, handleSubmit, setValue, watch, reset, formState: { errors } } = useForm<Form>({
    defaultValues: { guests: 2, time: "" },
  });
  const [done, setDone] = useState(false);
  const time = watch("time");

  const onSubmit = (data: Form) => {
    confetti({ particleCount: 140, spread: 80, origin: { y: 0.6 }, colors: ["#f7c873", "#d97742", "#fbe6b4"] });
    setDone(true);
    const msg =
      `🍽️ *Table Booking Request — Anantra*\n\n` +
      `*Name:* ${data.name}\n` +
      `*Phone:* ${data.phone}\n` +
      `*Date:* ${data.date}\n` +
      `*Time:* ${data.time}\n` +
      `*Guests:* ${data.guests}\n` +
      (data.notes ? `*Notes:* ${data.notes}\n` : "") +
      `\nPlease confirm. Thanks!`;
    setTimeout(() => window.open(waLink(msg), "_blank"), 600);
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <section id="book" className="section-pad relative">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <span className="font-script text-2xl text-gold">Reserve</span>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl lg:text-6xl font-semibold">
            Book your <span className="text-gradient-gold">table</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Lock your favourite spot in seconds. We'll confirm your booking on WhatsApp.
          </p>
        </div>

        <div className="mt-10 glass rounded-3xl p-6 sm:p-10 shadow-card relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-radial-gold opacity-30 pointer-events-none" />
          <AnimatePresence mode="wait">
            {done ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="relative text-center py-10"
              >
                <div className="mx-auto h-20 w-20 rounded-full bg-gradient-gold shadow-glow inline-flex items-center justify-center animate-glow-pulse">
                  <CheckCircle2 className="h-10 w-10 text-primary-foreground" />
                </div>
                <h3 className="mt-6 font-display text-3xl">Booking Sent!</h3>
                <p className="mt-3 text-muted-foreground">
                  We've opened WhatsApp with your details. We'll confirm shortly. 🎉
                </p>
                <button
                  onClick={() => { setDone(false); reset(); }}
                  className="mt-6 inline-flex items-center gap-2 rounded-full glass px-5 py-2.5 text-sm font-semibold hover:bg-card"
                >
                  Make another booking
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit(onSubmit)}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="relative grid sm:grid-cols-2 gap-5"
              >
                <Field label="Name" icon={User} error={errors.name?.message}>
                  <input
                    {...register("name", { required: "Name is required", minLength: { value: 2, message: "Too short" } })}
                    className="field-input" placeholder="John Doe"
                  />
                </Field>
                <Field label="Phone" icon={Phone} error={errors.phone?.message}>
                  <input
                    type="tel"
                    {...register("phone", { required: "Phone is required", pattern: { value: /^[\d\s+()-]{8,}$/, message: "Enter a valid phone" } })}
                    className="field-input" placeholder="+91 98765 43210"
                  />
                </Field>
                <Field label="Date" icon={Calendar} error={errors.date?.message}>
                  <input
                    type="date"
                    min={today}
                    {...register("date", { required: "Date is required" })}
                    className="field-input"
                  />
                </Field>
                <Field label="Guests" icon={Users} error={errors.guests?.message}>
                  <input
                    type="number" min={1} max={20}
                    {...register("guests", { required: "Required", min: { value: 1, message: "At least 1" }, max: { value: 20, message: "Call us for groups >20" }, valueAsNumber: true })}
                    className="field-input"
                  />
                </Field>
                <div className="sm:col-span-2">
                  <label className="text-sm flex items-center gap-2 text-muted-foreground mb-2"><Clock className="h-4 w-4" /> Pick a time slot</label>
                  <div className="flex flex-wrap gap-2">
                    {slots.map((s) => (
                      <button
                        type="button"
                        key={s}
                        onClick={() => setValue("time", s, { shouldValidate: true })}
                        className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                          time === s ? "bg-gradient-gold text-primary-foreground shadow-glow" : "glass hover:bg-card"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                  <input type="hidden" {...register("time", { required: "Pick a time slot" })} />
                  {errors.time && <p className="mt-2 text-xs text-destructive">{errors.time.message}</p>}
                </div>
                <div className="sm:col-span-2">
                  <Field label="Special requests" icon={MessageSquare}>
                    <textarea
                      {...register("notes")}
                      rows={3}
                      className="field-input resize-none"
                      placeholder="Birthday, anniversary, dietary notes…"
                    />
                  </Field>
                </div>

                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-gold px-6 py-4 font-semibold text-primary-foreground shadow-glow hover:scale-[1.01] transition-transform"
                  >
                    <MessageCircle className="h-4 w-4" /> Confirm via WhatsApp
                  </button>
                  <p className="mt-3 text-center text-xs text-muted-foreground">
                    We'll confirm your booking on WhatsApp within minutes.
                  </p>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>

      <style>{`
        .field-input {
          width: 100%;
          background: color-mix(in oklab, var(--background) 60%, transparent);
          border: 1px solid var(--border);
          border-radius: 0.75rem;
          padding: 0.75rem 1rem;
          color: var(--foreground);
          font-size: 0.9rem;
          transition: border-color .2s, box-shadow .2s;
        }
        .field-input:focus { outline: none; border-color: var(--gold); box-shadow: 0 0 0 3px color-mix(in oklab, var(--gold) 25%, transparent); }
        .field-input::placeholder { color: var(--muted-foreground); }
      `}</style>
    </section>
  );
}

function Field({ label, icon: Icon, error, children }: { label: string; icon: any; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-sm flex items-center gap-2 text-muted-foreground mb-2"><Icon className="h-4 w-4" /> {label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-destructive">{error}</span>}
    </label>
  );
}
