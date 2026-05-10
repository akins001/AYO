import lashes from "@/assets/gallery-lashes.jpg";
import nails from "@/assets/gallery-nails.jpg";
import braids from "@/assets/gallery-braids.jpg";
import frontal from "@/assets/gallery-frontal.jpg";
import makeup from "@/assets/gallery-makeup.jpg";
import dreads from "@/assets/gallery-dreads.jpg";
import piercing from "@/assets/gallery-piercing.jpg";

import { motion } from "framer-motion";
import { Reveal } from "./Reveal";

const items = [
  { src: lashes, alt: "Mink lash extensions in Kubwa Abuja", tag: "Lashes", span: "row-span-2" },
  { src: braids, alt: "Knotless braids salon Kubwa Abuja", tag: "Braids", span: "" },
  { src: nails, alt: "Acrylic nails in Kubwa Abuja", tag: "Nails", span: "" },
  { src: frontal, alt: "Frontal wig installation Abuja", tag: "Frontal", span: "row-span-2" },
  { src: makeup, alt: "Soft glam makeup Abuja", tag: "Makeup", span: "" },
  { src: dreads, alt: "Dreadlocks styling Kubwa", tag: "Locs", span: "" },
  { src: piercing, alt: "Body piercing studio Abuja", tag: "Piercing", span: "" },
];

export function Gallery() {
  return (
    <section id="gallery" className="py-20 lg:py-28 bg-secondary/40">
      <div className="max-w-7xl mx-auto px-5 lg:px-10">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-accent">The Gallery</span>
            <h2 className="font-display text-4xl md:text-5xl mt-3 max-w-xl">
              Real transformations. Real glow.
            </h2>
          </div>
          <a href="https://instagram.com/ayo4nails" target="_blank" rel="noreferrer" className="text-sm uppercase tracking-widest text-muted-foreground hover:text-accent">
            Follow @ayo4nails →
          </a>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] md:auto-rows-[220px] gap-3 md:gap-4">
          {items.map((it, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className={`relative overflow-hidden rounded-2xl group ${it.span}`}
            >
              <img
                src={it.src}
                alt={it.alt}
                width={800}
                height={800}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <figcaption className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-background/80 backdrop-blur text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                {it.tag}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
