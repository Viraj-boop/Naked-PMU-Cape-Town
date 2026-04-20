import { Instagram } from "lucide-react";
import { images } from "@/data/site";

const tiles = [
  images.serviceBrows,
  images.serviceLips,
  images.afterEyes,
  images.serviceFineline,
  images.studio,
  images.afterBrows,
];

const InstagramFeed = () => {
  return (
    <section className="container py-28">
      <div className="text-center max-w-xl mx-auto mb-14">
        <p className="reveal text-[11px] tracking-[0.4em] uppercase text-muted-foreground mb-4">Follow along</p>
        <h2 className="reveal font-serif text-4xl sm:text-5xl">
          @nakedpmu
        </h2>
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noreferrer"
          className="reveal inline-flex items-center gap-2 mt-4 text-sm tracking-[0.2em] uppercase gold-underline pb-1"
        >
          <Instagram className="size-4" /> View on Instagram
        </a>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
        {tiles.map((src, idx) => (
          <a
            key={idx}
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="reveal group relative aspect-square overflow-hidden bg-secondary"
          >
            <img
              src={src}
              alt={`Instagram post ${idx + 1}`}
              loading="lazy"
              className="size-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/40 transition-colors duration-500 flex items-center justify-center">
              <Instagram className="size-6 text-background opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default InstagramFeed;
