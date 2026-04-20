import { Link } from "react-router-dom";
import { Clock, Heart, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { services } from "@/data/site";

const PageHero = ({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) => (
  <section className="pt-40 pb-16 bg-secondary/40">
    <div className="container max-w-3xl text-center">
      <p className="text-[11px] tracking-[0.4em] uppercase text-muted-foreground mb-4">{eyebrow}</p>
      <h1 className="font-serif text-5xl sm:text-6xl text-balance">{title}</h1>
      {sub && <p className="mt-5 text-muted-foreground leading-relaxed max-w-xl mx-auto">{sub}</p>}
    </div>
  </section>
);

const Services = () => {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="Refined treatments, designed around you."
        sub="Each service begins with a personal consultation. We map, design and tailor every detail to suit your face, lifestyle and natural features."
      />

      <div className="container py-24 space-y-32">
        {services.map((s, idx) => (
          <article
            key={s.slug}
            id={s.slug}
            className={`reveal grid lg:grid-cols-2 gap-12 items-center ${idx % 2 ? "lg:[&>div:first-child]:order-2" : ""}`}
          >
            <div className="aspect-[4/5] overflow-hidden">
              <img src={s.image} alt={s.name} loading="lazy" className="size-full object-cover" />
            </div>
            <div>
              <p className="text-[11px] tracking-[0.4em] uppercase text-muted-foreground mb-3">{s.category}</p>
              <h2 className="font-serif text-4xl sm:text-5xl">{s.name}</h2>
              <p className="text-sm tracking-[0.2em] uppercase text-gold mt-2">{s.tagline}</p>
              <p className="mt-6 text-muted-foreground leading-relaxed">{s.description}</p>

              <ul className="mt-6 space-y-2">
                {s.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-sm">
                    <Sparkles className="size-4 text-gold mt-0.5 shrink-0" /> {b}
                  </li>
                ))}
              </ul>

              <div className="grid grid-cols-3 gap-4 mt-8 py-6 border-y border-border">
                <div>
                  <Clock className="size-4 text-gold mb-2" />
                  <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Duration</div>
                  <div className="text-sm font-medium mt-1">{s.duration}</div>
                </div>
                <div>
                  <Heart className="size-4 text-gold mb-2" />
                  <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Healing</div>
                  <div className="text-sm font-medium mt-1">{s.healing}</div>
                </div>
                <div>
                  <Sparkles className="size-4 text-gold mb-2" />
                  <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Investment</div>
                  <div className="text-sm font-medium mt-1">{s.price}</div>
                </div>
              </div>

              <Button asChild variant="luxe" className="mt-8">
                <Link to={`/booking?service=${s.slug}`}>Book {s.name}</Link>
              </Button>
            </div>
          </article>
        ))}
      </div>
    </>
  );
};

export default Services;
