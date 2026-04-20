import { useEffect, useState } from "react";
import { X, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

const EmailPopup = () => {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (sessionStorage.getItem("naked-pmu-popup")) return;
    const t = setTimeout(() => setOpen(true), 12000);
    return () => clearTimeout(t);
  }, []);

  const close = () => {
    setOpen(false);
    sessionStorage.setItem("naked-pmu-popup", "1");
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Welcome — check your inbox for your free consultation voucher.");
    close();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] bg-foreground/40 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
      <div className="relative bg-background max-w-md w-full p-10 shadow-elegant border border-border">
        <button onClick={close} aria-label="Close" className="absolute top-4 right-4 text-muted-foreground hover:text-foreground">
          <X className="size-5" />
        </button>
        <Sparkles className="size-7 text-gold mb-6" />
        <h3 className="font-serif text-3xl leading-tight">A gift, just for you.</h3>
        <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
          Sign up and receive a complimentary 30-minute consultation with our master artist.
        </p>
        <form onSubmit={submit} className="mt-6 space-y-3">
          <Input
            type="email"
            required
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded-none h-12"
          />
          <Button type="submit" variant="luxe" className="w-full h-12">Claim my consultation</Button>
        </form>
      </div>
    </div>
  );
};

export default EmailPopup;
