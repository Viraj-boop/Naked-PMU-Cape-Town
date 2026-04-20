import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { faqs } from "@/data/site";
import { Instagram, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { toast } from "sonner";

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Thank you — we'll be in touch within 24 hours.");
    setName(""); setEmail(""); setMessage("");
  };

  return (
    <>
      <section className="pt-40 pb-12 bg-secondary/40">
        <div className="container max-w-3xl text-center">
          <p className="text-[11px] tracking-[0.4em] uppercase text-muted-foreground mb-4">Contact</p>
          <h1 className="font-serif text-5xl sm:text-6xl text-balance">Let's talk beauty.</h1>
          <p className="mt-4 text-muted-foreground">Questions? We'd love to hear from you.</p>
        </div>
      </section>

      <section className="container py-20 grid lg:grid-cols-2 gap-16">
        <div>
          <h2 className="font-serif text-3xl">Get in touch</h2>
          <ul className="mt-8 space-y-5 text-sm">
            <li className="flex gap-4"><MapPin className="size-5 text-gold" /> Westlake, Cape Town, South Africa</li>
            <li className="flex gap-4"><Phone className="size-5 text-gold" /> +27 00 000 0000</li>
            <li className="flex gap-4"><Mail className="size-5 text-gold" /> hello@nakedpmu.co.za</li>
            <li className="flex gap-4"><Instagram className="size-5 text-gold" /> <a href="https://instagram.com" className="gold-underline">@nakedpmu</a></li>
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="https://wa.me/27000000000"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 bg-foreground text-background tracking-[0.2em] uppercase text-xs hover:opacity-90"
            >
              <MessageCircle className="size-4" /> WhatsApp us
            </a>
          </div>

          <div className="mt-10 aspect-[4/3] overflow-hidden border border-border">
            <iframe
              title="Naked PMU studio location"
              src="https://www.google.com/maps?q=Westlake,+Cape+Town,+South+Africa&output=embed"
              className="size-full"
              loading="lazy"
            />
          </div>
        </div>

        <form onSubmit={submit} className="bg-card border border-border p-8 space-y-5 h-fit">
          <h2 className="font-serif text-3xl">Send a message</h2>
          <div>
            <Label htmlFor="cname">Name</Label>
            <Input id="cname" required value={name} onChange={(e) => setName(e.target.value)} className="rounded-none mt-2 h-12" />
          </div>
          <div>
            <Label htmlFor="cemail">Email</Label>
            <Input id="cemail" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="rounded-none mt-2 h-12" />
          </div>
          <div>
            <Label htmlFor="cmsg">Message</Label>
            <Textarea id="cmsg" required value={message} onChange={(e) => setMessage(e.target.value)} className="rounded-none mt-2 min-h-32" />
          </div>
          <Button type="submit" variant="luxe" className="w-full h-12">Send message</Button>
        </form>
      </section>

      <section className="container pb-28 max-w-3xl">
        <p className="text-[11px] tracking-[0.4em] uppercase text-muted-foreground text-center mb-4">FAQ</p>
        <h2 className="font-serif text-4xl text-center mb-10">Common questions, answered</h2>
        <Accordion type="single" collapsible className="border-t border-border">
          {faqs.map((f, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="border-b border-border">
              <AccordionTrigger className="font-serif text-lg text-left">{f.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </>
  );
};

export default Contact;
