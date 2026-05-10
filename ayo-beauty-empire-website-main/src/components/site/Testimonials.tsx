import { Star } from "lucide-react";
import { Reveal, StaggerGroup, StaggerItem } from "./Reveal";

const reviews = [
  { name: "Amaka O.", role: "Lash client", text: "My lashes lasted weeks and looked SO natural. The studio is gorgeous and the service is top-tier. Found my forever spot in Kubwa!" },
  { name: "Zainab A.", role: "Bridal glam", text: "They did my bridal makeup, frontal install and nails — every single thing was perfect. I felt like a queen all day." },
  { name: "Chioma E.", role: "Braids client", text: "The neatest knotless braids I've ever had in Abuja. Booking was easy and they even came to my house. 10/10." },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-5 lg:px-10">
        <Reveal className="max-w-2xl mb-14">
          <span className="text-xs uppercase tracking-[0.25em] text-accent">Kind Words</span>
          <h2 className="font-display text-4xl md:text-5xl mt-3">
            Loved by hundreds of beautiful women.
          </h2>
        </Reveal>
        <StaggerGroup className="grid md:grid-cols-3 gap-5">
          {reviews.map((r) => (
            <StaggerItem key={r.name}>
              <div className="h-full bg-primary-foreground/5 border border-primary-foreground/10 rounded-3xl p-7 backdrop-blur">
                <div className="flex gap-1 text-accent mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                </div>
                <p className="text-primary-foreground/85 leading-relaxed">"{r.text}"</p>
                <div className="mt-6 pt-5 border-t border-primary-foreground/10">
                  <p className="font-display text-lg">{r.name}</p>
                  <p className="text-xs uppercase tracking-widest text-primary-foreground/50">{r.role}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
