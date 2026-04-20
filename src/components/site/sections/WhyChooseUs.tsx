import { Award, Sparkles, HeartHandshake, ShieldCheck } from "lucide-react";

const items = [
  { icon: Award, title: "21+ years experience", body: "Two decades of refining technique, artistry and care." },
  { icon: Sparkles, title: "Naturally beautiful", body: "We enhance — never overpower — your unique features." },
  { icon: HeartHandshake, title: "Personal consultation", body: "Every treatment begins with listening, mapping and design." },
  { icon: ShieldCheck, title: "Premium, hygienic studio", body: "Single-use tools and a calm, luxurious environment." },
];

const WhyChooseUs = () => {
  return (
    <section className="container py-28">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <p className="reveal text-[11px] tracking-[0.4em] uppercase text-muted-foreground mb-4">Why Naked PMU</p>
        <h2 className="reveal font-serif text-4xl sm:text-5xl text-balance">
          A philosophy of <em className="italic text-gold">quiet</em> beauty
        </h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border">
        {items.map(({ icon: Icon, title, body }) => (
          <div key={title} className="reveal bg-background p-8 hover:bg-secondary/40 transition-colors duration-500">
            <div className="size-12 rounded-full gradient-gold flex items-center justify-center mb-6">
              <Icon className="size-5 text-gold-foreground" />
            </div>
            <h3 className="font-serif text-2xl mb-3">{title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{body}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhyChooseUs;
