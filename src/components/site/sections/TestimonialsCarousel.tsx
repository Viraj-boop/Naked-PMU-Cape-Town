import { useEffect, useState } from "react";
import { Star, Quote } from "lucide-react";
import { testimonials } from "@/data/site";

const TestimonialsCarousel = () => {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % testimonials.length), 6000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="bg-foreground text-background py-28 overflow-hidden">
      <div className="container max-w-3xl text-center">
        <p className="reveal text-[11px] tracking-[0.4em] uppercase text-background/60 mb-6">Kind words</p>
        <Quote className="reveal mx-auto size-10 text-gold mb-8" />
        <div className="relative min-h-[260px] sm:min-h-[200px]">
          {testimonials.map((t, idx) => (
            <blockquote
              key={idx}
              className={`absolute inset-0 transition-all duration-700 ${
                idx === i ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
              }`}
            >
              <p className="font-serif text-2xl sm:text-3xl italic leading-relaxed text-balance">
                "{t.quote}"
              </p>
              <div className="mt-8 flex items-center justify-center gap-1 text-gold">
                {Array.from({ length: t.rating }).map((_, r) => (
                  <Star key={r} className="size-4 fill-current" />
                ))}
              </div>
              <div className="mt-4 text-sm text-background/70">
                — {t.name} · {t.service}
              </div>
            </blockquote>
          ))}
        </div>
        <div className="flex justify-center gap-2 mt-12">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              aria-label={`Show testimonial ${idx + 1}`}
              onClick={() => setI(idx)}
              className={`h-px transition-all duration-500 ${
                idx === i ? "w-12 bg-gold" : "w-6 bg-background/30"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsCarousel;
