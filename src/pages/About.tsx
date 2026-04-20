import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { images } from "@/data/site";
import { Award, Heart, MapPin, Sparkles } from "lucide-react";

const About = () => {
  return (
    <>
      <section className="pt-40 pb-16 bg-secondary/40">
        <div className="container grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-[11px] tracking-[0.4em] uppercase text-muted-foreground mb-4">Our story</p>
            <h1 className="font-serif text-5xl sm:text-6xl text-balance leading-tight">
              Two decades devoted to <em className="italic text-gold">natural</em> beauty.
            </h1>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              Naked PMU was founded on a simple belief — that the most beautiful results are the ones
              no one can quite put their finger on. Our work isn't loud. It's the quiet confidence of
              waking up looking like the very best version of yourself.
            </p>
          </div>
          <div className="aspect-[4/5] overflow-hidden">
            <img src={images.founder} alt="Naked PMU master artist in the Cape Town studio" className="size-full object-cover" loading="lazy" />
          </div>
        </div>
      </section>

      <section className="container py-28 grid lg:grid-cols-3 gap-12">
        {[
          { icon: Award, title: "21+ years of mastery", body: "Trained internationally and continually refining technique with the world's leading PMU artists." },
          { icon: Heart, title: "A natural philosophy", body: "We celebrate your features. Every brow, every lip is mapped to your face — never a template." },
          { icon: Sparkles, title: "Premium, certified", body: "Internationally certified. Single-use, sterile tooling. Pharmaceutical-grade pigments." },
        ].map(({ icon: Icon, title, body }) => (
          <div key={title} className="reveal">
            <div className="size-12 rounded-full gradient-gold flex items-center justify-center mb-6">
              <Icon className="size-5 text-gold-foreground" />
            </div>
            <h3 className="font-serif text-2xl">{title}</h3>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{body}</p>
          </div>
        ))}
      </section>

      <section className="bg-secondary/40 py-28">
        <div className="container grid lg:grid-cols-2 gap-12 items-center">
          <div className="aspect-[4/5] overflow-hidden order-2 lg:order-1">
            <img src={images.studio} alt="Inside the Naked PMU studio in Westlake, Cape Town" className="size-full object-cover" loading="lazy" />
          </div>
          <div className="order-1 lg:order-2">
            <p className="text-[11px] tracking-[0.4em] uppercase text-muted-foreground mb-4">The studio</p>
            <h2 className="font-serif text-4xl sm:text-5xl text-balance leading-tight">
              A private sanctuary in <em className="italic text-gold">Westlake</em>.
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              Soft light, sheer linen, fresh orchids and a single treatment chair. Every appointment
              is one-to-one — your time, your face, our complete attention.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
              <li>· Single-use, sterile tooling</li>
              <li>· Pharmaceutical-grade pigments</li>
              <li>· Internationally certified artist</li>
              <li>· Private parking, easy access</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-foreground text-background py-28">
        <div className="container max-w-3xl text-center">
          <MapPin className="mx-auto size-7 text-gold mb-6" />
          <h2 className="font-serif text-4xl sm:text-5xl">Visit our studio in Westlake</h2>
          <p className="mt-4 text-background/70 max-w-xl mx-auto">
            A serene, private space designed for the ultimate beauty experience. Tea, gentle music, and your custom consultation await.
          </p>
          <Button asChild variant="gold" className="mt-8">
            <Link to="/booking">Book your visit</Link>
          </Button>
        </div>
      </section>
    </>
  );
};

export default About;
