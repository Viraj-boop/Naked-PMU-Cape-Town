import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { services } from "@/data/site";
import { Check, MessageCircle, CreditCard } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const times = ["09:00", "10:30", "12:00", "13:30", "15:00", "16:30"];

const Booking = () => {
  const [params] = useSearchParams();
  const initialService = params.get("service") || services[0].slug;
  const [service, setService] = useState(initialService);
  const [date, setDate] = useState<Date | undefined>();
  const [time, setTime] = useState<string>();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");

  const selected = useMemo(() => services.find((s) => s.slug === service)!, [service]);
  const ready = service && date && time && name && email && phone;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ready) return;
    toast.success("Booking request sent! We'll confirm via email within 24 hours.");
  };

  const wa = `https://wa.me/27000000000?text=${encodeURIComponent(
    `Hi Naked PMU, I'd like to book ${selected.name}${date ? ` on ${date.toDateString()}` : ""}${
      time ? ` at ${time}` : ""
    }.`
  )}`;

  return (
    <>
      <section className="pt-40 pb-12 bg-secondary/40">
        <div className="container max-w-3xl text-center">
          <p className="text-[11px] tracking-[0.4em] uppercase text-muted-foreground mb-4">Book</p>
          <h1 className="font-serif text-5xl sm:text-6xl text-balance">Reserve your appointment.</h1>
          <p className="mt-4 text-muted-foreground">
            Select a service, pick a date, and we'll confirm within 24 hours. A R500 deposit secures your booking.
          </p>
        </div>
      </section>

      <form onSubmit={submit} className="container py-16 grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-12">
          {/* Service */}
          <section>
            <h2 className="font-serif text-3xl mb-6"><span className="text-gold">01.</span> Choose service</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {services.map((s) => (
                <button
                  key={s.slug}
                  type="button"
                  onClick={() => setService(s.slug)}
                  className={cn(
                    "text-left p-5 border transition-all hover-lift",
                    service === s.slug
                      ? "border-foreground bg-foreground text-background"
                      : "border-border bg-card hover:border-foreground"
                  )}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="font-serif text-xl">{s.name}</div>
                      <div className="text-xs tracking-[0.2em] uppercase opacity-70 mt-1">{s.duration} · {s.price}</div>
                    </div>
                    {service === s.slug && <Check className="size-5 text-gold" />}
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* Date & time */}
          <section>
            <h2 className="font-serif text-3xl mb-6"><span className="text-gold">02.</span> Date & time</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="border border-border p-2 bg-card">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  disabled={(d) => d < new Date(new Date().setHours(0, 0, 0, 0))}
                  className={cn("p-3 pointer-events-auto")}
                />
              </div>
              <div>
                <Label className="text-xs tracking-[0.25em] uppercase text-muted-foreground">Available times</Label>
                <div className="grid grid-cols-3 gap-2 mt-3">
                  {times.map((t) => (
                    <button
                      type="button"
                      key={t}
                      onClick={() => setTime(t)}
                      className={cn(
                        "py-3 text-sm border transition-colors",
                        time === t
                          ? "bg-foreground text-background border-foreground"
                          : "border-border hover:border-foreground"
                      )}
                    >
                      {t}
                    </button>
                  ))}
                </div>
                {date && time && (
                  <p className="mt-6 text-sm text-muted-foreground">
                    Selected: <span className="text-foreground">{date.toDateString()} at {time}</span>
                  </p>
                )}
              </div>
            </div>
          </section>

          {/* Details */}
          <section>
            <h2 className="font-serif text-3xl mb-6"><span className="text-gold">03.</span> Your details</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name">Full name</Label>
                <Input id="name" required value={name} onChange={(e) => setName(e.target.value)} className="rounded-none mt-2 h-12" />
              </div>
              <div>
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" required value={phone} onChange={(e) => setPhone(e.target.value)} className="rounded-none mt-2 h-12" />
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="rounded-none mt-2 h-12" />
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="notes">Notes (optional)</Label>
                <Textarea id="notes" value={notes} onChange={(e) => setNotes(e.target.value)} className="rounded-none mt-2 min-h-28" />
              </div>
            </div>
          </section>
        </div>

        {/* Summary */}
        <aside className="lg:sticky lg:top-32 h-fit border border-border bg-card p-8">
          <h3 className="font-serif text-2xl">Your appointment</h3>
          <div className="mt-6 space-y-4 text-sm">
            <div className="flex justify-between"><span className="text-muted-foreground">Service</span><span>{selected.name}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Duration</span><span>{selected.duration}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Date</span><span>{date ? date.toDateString() : "—"}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Time</span><span>{time || "—"}</span></div>
            <div className="border-t border-border pt-4 flex justify-between font-serif text-lg">
              <span>Investment</span><span>{selected.price}</span>
            </div>
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Deposit to confirm</span><span>R500</span>
            </div>
          </div>

          <Button type="submit" disabled={!ready} variant="luxe" className="w-full mt-8 h-12 gap-2">
            <CreditCard className="size-4" /> Pay deposit & book
          </Button>
          <a
            href={wa}
            target="_blank"
            rel="noreferrer"
            className="mt-3 w-full inline-flex items-center justify-center gap-2 h-12 border border-foreground text-foreground tracking-[0.2em] uppercase text-xs hover:bg-foreground hover:text-background transition-colors"
          >
            <MessageCircle className="size-4" /> Book via WhatsApp
          </a>
          <p className="mt-4 text-[11px] text-muted-foreground leading-relaxed">
            Secure deposit payments coming soon. We'll confirm your booking within 24 hours.
          </p>
        </aside>
      </form>
    </>
  );
};

export default Booking;
