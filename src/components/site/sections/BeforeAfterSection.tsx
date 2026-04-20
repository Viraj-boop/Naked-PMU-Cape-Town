import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import BeforeAfter from "@/components/site/BeforeAfter";
import { images } from "@/data/site";

const BeforeAfterSection = () => {
  return (
    <section className="bg-secondary/40 py-28">
      <div className="container grid lg:grid-cols-2 gap-12 items-center">
        <div className="reveal">
          <p className="text-[11px] tracking-[0.4em] uppercase text-muted-foreground mb-4">The transformation</p>
          <h2 className="font-serif text-4xl sm:text-5xl text-balance leading-tight">
            See the difference a <em className="italic text-gold">refined</em> hand makes.
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed max-w-md">
            Drag the slider to reveal a real client transformation. Every treatment is custom-mapped to your
            face shape, skin tone and lifestyle for results that feel unmistakably yours.
          </p>
          <Button asChild variant="luxe" className="mt-8">
            <Link to="/results">View full gallery</Link>
          </Button>
        </div>
        <div className="reveal">
          <BeforeAfter before={images.beforeBrows} after={images.afterBrows} alt="Permanent brows transformation" />
        </div>
      </div>
    </section>
  );
};

export default BeforeAfterSection;
