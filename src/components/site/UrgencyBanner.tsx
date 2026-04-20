import { Sparkles } from "lucide-react";

const UrgencyBanner = () => {
  return (
    <div className="bg-foreground text-background text-center text-xs tracking-[0.25em] uppercase py-2.5 px-4">
      <span className="inline-flex items-center gap-2">
        <Sparkles className="size-3.5 text-gold" />
        Limited slots available this week — book your consultation today
        <Sparkles className="size-3.5 text-gold" />
      </span>
    </div>
  );
};

export default UrgencyBanner;
