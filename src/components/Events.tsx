import { motion } from "framer-motion";
import { Cake, PartyPopper, Users } from "lucide-react";
import { waLink } from "@/lib/restaurant";
import heroImg from "@/assets/hero-interior.jpeg";
import dessertImg from "@/assets/dish-dessert.jpg";
import paneerImg from "@/assets/dish-paneer.jpg";

const packs = [
  {
    icon: Cake,
    title: "Birthday Bash",
    desc: "Decor, complimentary cake cutting, surprise dessert & photo memory.",
    img: dessertImg,
    price: "From ₹2,499",
  },
  {
    icon: PartyPopper,
    title: "Anniversary Date",
    desc: "Reserved corner, candle-lit table, signature mocktail welcome.",
    img: heroImg,
    price: "From ₹1,499",
  },
  {
    icon: Users,
    title: "Small Group Celebrations",
    desc: "Up to 25 guests — curated menu, dedicated server, custom decor.",
    img: paneerImg,
    price: "From ₹499/guest",
  },
];

export default function Events() {
  return (
    <section id="events" className="section-pad">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <span className="font-script text-2xl text-gold">Celebrate with us</span>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl lg:text-6xl font-semibold">
            Events & <span className="text-gradient-gold">Celebrations</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            From intimate birthdays to milestone anniversaries — we'll make your moment
            unforgettable.
          </p>
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {packs.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative rounded-3xl overflow-hidden ring-1 ring-border hover-lift"
            >
              <div className="aspect-[4/3] relative">
                <img
                  src={p.img}
                  alt={p.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-gold text-primary-foreground shadow-glow">
                  <p.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-3 font-display text-2xl">{p.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{p.desc}</p>
                <div className="mt-2 text-gold text-sm font-semibold">{p.price}</div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href={waLink("Hi Anantra! I'd like to plan a celebration. Please share details.")}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-gold px-7 py-3.5 font-semibold text-primary-foreground shadow-glow hover:scale-105 transition-transform"
          >
            <PartyPopper className="h-4 w-4" /> Plan Your Celebration
          </a>
        </div>
      </div>
    </section>
  );
}
