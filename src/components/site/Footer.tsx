import { Link } from "react-router-dom";
import { Instagram, MapPin, Mail, Phone } from "lucide-react";

const Footer = () => {
  return (
    <footer className="mt-32 border-t border-border/60 bg-secondary/40">
      <div className="container py-16 grid gap-12 md:grid-cols-4">
        <div className="space-y-3 md:col-span-2">
          <div className="flex flex-col leading-none">
            <span className="font-serif text-3xl">Naked PMU</span>
            <span className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground">Cape Town</span>
          </div>
          <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
            Enhancing your natural beauty for 21+ years. A boutique permanent makeup studio in Westlake, Cape Town.
          </p>
        </div>

        <div className="space-y-3 text-sm">
          <h4 className="font-serif text-lg">Explore</h4>
          <ul className="space-y-2 text-muted-foreground">
            <li><Link to="/services" className="gold-underline">Services</Link></li>
            <li><Link to="/results" className="gold-underline">Results</Link></li>
            <li><Link to="/about" className="gold-underline">About</Link></li>
            <li><Link to="/booking" className="gold-underline">Book</Link></li>
          </ul>
        </div>

        <div className="space-y-3 text-sm">
          <h4 className="font-serif text-lg">Studio</h4>
          <ul className="space-y-2 text-muted-foreground">
            <li className="flex gap-2"><MapPin className="size-4 mt-0.5 shrink-0" /> Westlake, Cape Town</li>
            <li className="flex gap-2"><Phone className="size-4 mt-0.5 shrink-0" /> +27 00 000 0000</li>
            <li className="flex gap-2"><Mail className="size-4 mt-0.5 shrink-0" /> hello@nakedpmu.co.za</li>
            <li>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 gold-underline">
                <Instagram className="size-4" /> @nakedpmu
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/60">
        <div className="container py-6 text-xs text-muted-foreground flex flex-col sm:flex-row justify-between gap-2">
          <p>© {new Date().getFullYear()} Naked PMU Cape Town. All rights reserved.</p>
          <p>Crafted with care · Westlake, Cape Town</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
