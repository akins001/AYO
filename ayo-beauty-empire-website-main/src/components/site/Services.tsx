import { Eye, Hand, Scissors, Flame, Gem, Brush } from "lucide-react";
import { Reveal, StaggerGroup, StaggerItem } from "./Reveal";

const services = [
  { icon: Eye, title: "Lash Extensions", desc: "Classic, hybrid & volume mink lashes for a flawless flutter." },
  { icon: Hand, title: "Acrylic Nails", desc: "Custom shapes, gel polish & nail art that lasts." },
  { icon: Scissors, title: "Braids & Frontal Install", desc: "Knotless braids, boho, and seamless frontal installs." },
  { icon: Flame, title: "Dreadlocks", desc: "Starter locs, retwist & maintenance by certified loctitians." },
  { icon: Gem, title: "Body Piercing", desc: "Safe, sterile piercings with premium gold jewelry." },
  { icon: Brush, title: "Makeup Services", desc: "Soft glam, bridal & photoshoot-ready beauty looks." },
];

export function Services() {
  return (
    <section id="services" className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-5 lg:px-10">
        <Reveal className="max-w-2xl mb-14">
          <span className="text-xs uppercase tracking-[0.25em] text-accent">Our Services</span>
          <h2 className="font-display text-4xl md:text-5xl mt-3">
            Beauty crafted with intention
          </h2>
          <p className="text-muted-foreground mt-4">
            From lash extensions in Kubwa Abuja to acrylic nails and braids — every service is delivered by skilled artists in a serene, hygienic studio.
          </p>
        </Reveal>
        <StaggerGroup className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <StaggerItem key={s.title}>
              <article className="group relative h-full bg-card border border-border rounded-3xl p-7 hover:border-accent/60 transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-luxe)]">
                <div className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center mb-5 group-hover:bg-gold-gradient transition-colors">
                  <s.icon size={22} className="text-foreground" />
                </div>
                <h3 className="font-display text-xl">{s.title}</h3>
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{s.desc}</p>
                <a
                  href="#booking"
                  className="mt-6 inline-flex items-center text-xs uppercase tracking-widest font-medium border-b border-foreground/40 pb-0.5 hover:border-accent hover:text-accent transition"
                >
                  Book Now →
                </a>
                <span className="absolute top-6 right-6 text-xs text-muted-foreground/40 font-display">
                  0{i + 1}
                </span>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
