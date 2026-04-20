import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { images } from "@/data/site";

const Hero = () => {
  return (
    <section className="relative min-h-[100svh] flex items-center pt-24 overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={images.hero}
          alt="Naked PMU Cape Town — natural beauty editorial"
          className="size-full object-cover object-center"
          width={1536}
          height={1920}
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-background/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
      </div>

      <div className="container relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <div className="max-w-xl">
          <p className="reveal text-[11px] tracking-[0.4em] uppercase text-muted-foreground mb-6">
            Permanent Makeup Studio · Cape Town
          </p>
          <h1 className="reveal font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.05] text-balance text-foreground">
            Enhancing your <em className="text-gold not-italic font-light italic">natural</em> beauty for 21+ years
          </h1>
          <p className="reveal mt-6 text-lg text-muted-foreground leading-relaxed max-w-md">
            Save time. Wake up confident every day. A boutique studio offering bespoke microblading,
            lip blush and skin treatments — designed around you.
          </p>
          <div className="reveal mt-10 flex flex-wrap gap-4">
            <Button asChild variant="luxe" size="lg">
              <Link to="/booking">Book Appointment</Link>
            </Button>
            <Button asChild variant="outlineLuxe" size="lg">
              <Link to="/results">View Results</Link>
            </Button>
          </div>

          <div className="reveal mt-14 flex items-center gap-8 text-sm text-muted-foreground">
            <div>
              <div className="font-serif text-3xl text-foreground">21+</div>
              <div className="text-[10px] uppercase tracking-[0.25em]">Years experience</div>
            </div>
            <div className="h-10 w-px bg-border" />
            <div>
              <div className="font-serif text-3xl text-foreground">2,000+</div>
              <div className="text-[10px] uppercase tracking-[0.25em]">Happy clients</div>
            </div>
            <div className="h-10 w-px bg-border hidden sm:block" />
            <div className="hidden sm:block">
              <div className="font-serif text-3xl text-foreground">5.0★</div>
              <div className="text-[10px] uppercase tracking-[0.25em]">Average rating</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
