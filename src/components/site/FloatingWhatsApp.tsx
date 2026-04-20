import { MessageCircle } from "lucide-react";

const FloatingWhatsApp = () => {
  return (
    <a
      href="https://wa.me/27000000000?text=Hi%20Naked%20PMU%2C%20I%27d%20like%20to%20book%20an%20appointment."
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-40 group"
    >
      <span className="absolute inset-0 rounded-full bg-gold/40 animate-ping" />
      <span className="relative flex items-center gap-2 rounded-full bg-foreground text-background pl-4 pr-5 py-3 shadow-elegant hover-lift">
        <MessageCircle className="size-5" />
        <span className="text-xs tracking-widest uppercase hidden sm:inline">WhatsApp</span>
      </span>
    </a>
  );
};

export default FloatingWhatsApp;
