import { Award, Sparkle, CalendarCheck, ShieldCheck, Home } from "lucide-react";
import { Reveal, StaggerGroup, StaggerItem } from "./Reveal";

const items = [
  { icon: Award, title: "Professional Beauty Artists", desc: "Trained, certified and obsessed with details." },
  { icon: Sparkle, title: "Clean & Comfortable Space", desc: "A spotless studio designed to feel like a retreat." },
  { icon: CalendarCheck, title: "Easy Booking Process", desc: "Book in under 60 seconds — online or via WhatsApp." },
  { icon: ShieldCheck, title: "Quality Beauty Products", desc: "Premium, skin-safe products and tools only." },
  { icon: Home, title: "Home Service Available", desc: "We bring the salon experience to your doorstep in Abuja." },
];

export function WhyUs() {
  return (
    <section id="why" className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-5 lg:px-10 grid lg:grid-cols-12 gap-10">
        <Reveal className="lg:col-span-4">
          <span className="text-xs uppercase tracking-[0.25em] text-accent">Why Choose Us</span>
          <h2 className="font-display text-4xl md:text-5xl mt-3">
            The beauty salon Kubwa keeps coming back to.
          </h2>
          <p className="text-muted-foreground mt-5">
            We blend artistry, hygiene and warmth so every visit feels like a
            self-care ritual — not just a service.
          </p>
        </Reveal>
        <StaggerGroup className="lg:col-span-8 grid sm:grid-cols-2 gap-4">
          {items.map((i) => (
            <StaggerItem key={i.title}>
              <div className="h-full bg-card border border-border rounded-2xl p-6 flex gap-4 hover:border-accent/60 transition-colors">
                <div className="w-11 h-11 shrink-0 rounded-xl bg-gold-gradient flex items-center justify-center">
                  <i.icon size={20} className="text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-display text-lg">{i.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{i.desc}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
