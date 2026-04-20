import { Link, NavLink as RouterNavLink, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/results", label: "Results" },
  { to: "/about", label: "About" },
  { to: "/booking", label: "Booking" },
  { to: "/contact", label: "Contact" },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  return (
    <header
      className={cn(
        "transition-all duration-500",
        scrolled || open
          ? "bg-background/90 backdrop-blur-md border-b border-border/60 py-3"
          : "bg-background/70 backdrop-blur-sm py-4"
      )}
    >
      <div className="container flex items-center justify-between">
        <Link to="/" className="flex flex-col leading-none">
          <span className="font-serif text-2xl tracking-wide text-foreground">Naked</span>
          <span className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground">PMU · Cape Town</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-9">
          {links.map((l) => (
            <RouterNavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) =>
                cn(
                  "text-sm tracking-wide gold-underline pb-1",
                  isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                )
              }
            >
              {l.label}
            </RouterNavLink>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button asChild variant="luxe" size="sm">
            <Link to="/booking">Book Appointment</Link>
          </Button>
        </div>

        <button
          aria-label="Toggle menu"
          className="lg:hidden p-2 text-foreground"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden container pt-6 pb-8 space-y-5 animate-fade-in">
          {links.map((l) => (
            <RouterNavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) =>
                cn(
                  "block font-serif text-2xl",
                  isActive ? "text-foreground" : "text-muted-foreground"
                )
              }
            >
              {l.label}
            </RouterNavLink>
          ))}
          <Button asChild variant="luxe" className="w-full mt-4">
            <Link to="/booking">Book Appointment</Link>
          </Button>
        </div>
      )}
    </header>
  );
};

export default Header;
