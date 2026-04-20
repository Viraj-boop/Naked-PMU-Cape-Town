import { useState } from "react";
import { X } from "lucide-react";
import { gallery } from "@/data/site";
import BeforeAfter from "@/components/site/BeforeAfter";

const filters = ["All", "Brows", "Lips", "Eyes"] as const;

const Results = () => {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [lightbox, setLightbox] = useState<{ before: string; after: string } | null>(null);

  const items = gallery.filter((g) => filter === "All" || g.service === filter);

  return (
    <>
      <section className="pt-40 pb-12 bg-secondary/40">
        <div className="container max-w-3xl text-center">
          <p className="text-[11px] tracking-[0.4em] uppercase text-muted-foreground mb-4">Results</p>
          <h1 className="font-serif text-5xl sm:text-6xl text-balance">Real transformations.</h1>
          <p className="mt-5 text-muted-foreground max-w-xl mx-auto">
            Drag any image to reveal the before and after. Every result is unretouched.
          </p>
        </div>
      </section>

      <div className="container py-12 flex justify-center gap-2 flex-wrap">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`text-xs tracking-[0.25em] uppercase px-5 py-2 border transition-colors ${
              filter === f
                ? "bg-foreground text-background border-foreground"
                : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="container pb-28 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((g, i) => (
          <button
            key={i}
            onClick={() => setLightbox(g)}
            className="reveal text-left hover-lift"
          >
            <BeforeAfter before={g.before} after={g.after} alt={g.service} />
            <p className="mt-3 text-xs tracking-[0.25em] uppercase text-muted-foreground">{g.service}</p>
          </button>
        ))}
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-[70] bg-foreground/90 backdrop-blur p-4 flex items-center justify-center animate-fade-in"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-6 right-6 text-background"
            aria-label="Close"
            onClick={() => setLightbox(null)}
          >
            <X className="size-7" />
          </button>
          <div className="max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <BeforeAfter before={lightbox.before} after={lightbox.after} />
          </div>
        </div>
      )}
    </>
  );
};

export default Results;
