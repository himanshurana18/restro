import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode } from "swiper/modules";
import "swiper/css";
import { Star, Quote } from "lucide-react";
import { reviews } from "@/data/menuData";
import { RESTAURANT } from "@/lib/restaurant";

export default function Reviews() {
  return (
    <section id="reviews" className="section-pad">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <span className="font-script text-2xl text-gold">Loved by guests</span>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl lg:text-6xl font-semibold">
            What our <span className="text-gradient-gold">guests say</span>
          </h2>
          <div className="mt-6 inline-flex items-center gap-3 glass rounded-full px-5 py-2.5">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-gold text-gold" />
              ))}
            </div>
            <span className="font-display text-lg text-gold">4.7</span>
            <span className="text-xs text-muted-foreground">· 2,400+ Google Reviews</span>
          </div>
        </div>

        <div className="mt-12">
          <Swiper
            modules={[Autoplay, FreeMode]}
            spaceBetween={20}
            slidesPerView={1.1}
            freeMode
            loop
            autoplay={{ delay: 0, disableOnInteraction: false, pauseOnMouseEnter: true }}
            speed={5000}
            breakpoints={{ 640: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
          >
            {[...reviews, ...reviews].map((r, i) => (
              <SwiperSlide key={i} className="!h-auto">
                <article className="glass rounded-2xl p-6 h-full flex flex-col">
                  <Quote className="h-6 w-6 text-gold/60" />
                  <p className="mt-3 text-sm leading-relaxed text-foreground/90 flex-1">{r.text}</p>
                  <div className="mt-5 flex items-center gap-3">
                    <div className="h-11 w-11 rounded-full bg-gradient-gold inline-flex items-center justify-center font-display text-primary-foreground">
                      {r.name.charAt(0)}
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-semibold">{r.name}</div>
                      <div className="text-xs text-muted-foreground">{r.date}</div>
                    </div>
                    <div className="flex">
                      {Array.from({ length: r.rating }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-gold text-gold" />
                      ))}
                    </div>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="mt-10 text-center">
          <a
            href={RESTAURANT.mapsUrl}
            target="_blank" rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-gold px-6 py-3 font-semibold text-primary-foreground shadow-glow hover:scale-105 transition-transform"
          >
            <Star className="h-4 w-4" /> Leave a Review on Google
          </a>
        </div>
      </div>
    </section>
  );
}
