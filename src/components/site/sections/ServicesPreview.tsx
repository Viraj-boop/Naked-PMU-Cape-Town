import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/site";

const ServicesPreview = () => {
  return (
    <section className="container py-28">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
        <div className="reveal max-w-xl">
          <p className="text-[11px] tracking-[0.4em] uppercase text-muted-foreground mb-4">Our craft</p>
          <h2 className="font-serif text-4xl sm:text-5xl text-balance">
            Bespoke treatments, <em className="italic text-gold">naturally</em> beautiful results
          </h2>
        </div>
        <Link to="/services" className="reveal text-sm tracking-[0.2em] uppercase gold-underline pb-1">
          All services →
        </Link>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.slice(0, 6).map((s) => (
          <Link
            to={`/services#${s.slug}`}
            key={s.slug}
            className="reveal group hover-lift bg-card border border-border/60 overflow-hidden"
          >
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src={s.image}
                alt={s.name}
                loading="lazy"
                className="size-full object-cover transition-transform duration-[1.2s] group-hover:scale-105"
              />
            </div>
            <div className="p-6 flex items-start justify-between gap-4">
              <div>
                <h3 className="font-serif text-2xl">{s.name}</h3>
                <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground mt-1">{s.tagline}</p>
              </div>
              <ArrowUpRight className="size-5 text-muted-foreground group-hover:text-gold transition-colors" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default ServicesPreview;
