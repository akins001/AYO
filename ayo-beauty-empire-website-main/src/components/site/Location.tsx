import { MapPin, Clock, Phone } from "lucide-react";
import { motion } from "framer-motion";
import { Reveal } from "./Reveal";

export function Location() {
  return (
    <section id="location" className="py-20 lg:py-28 bg-secondary/40">
      <div className="max-w-7xl mx-auto px-5 lg:px-10 grid lg:grid-cols-2 gap-10 items-center">
        <Reveal>
          <span className="text-xs uppercase tracking-[0.25em] text-accent">Visit Us</span>
          <h2 className="font-display text-4xl md:text-5xl mt-3">Kubwa, Abuja</h2>
          <p className="text-muted-foreground mt-4 max-w-md">
            Find us in the heart of Kubwa. Walk-ins welcome by appointment — and we offer home service across Abuja.
          </p>
          <div className="mt-8 space-y-4">
            <Item icon={MapPin} label="Address" value="Kubwa, Abuja, Nigeria" />
            <Item icon={Clock} label="Open Hours" value="Mon – Sat · 9:00 AM – 8:00 PM" />
            <Item icon={Phone} label="Call / WhatsApp" value="+234 901 816 7212" />
          </div>
        </Reveal>
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-3xl overflow-hidden border border-border shadow-[var(--shadow-soft)] aspect-[4/3]"
        >
          <iframe
            title="AYO Beauty Empire location in Kubwa, Abuja"
            src="https://www.google.com/maps?q=Kubwa,+Abuja&output=embed"
            width="100%"
            height="100%"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            style={{ border: 0 }}
          />
        </motion.div>
      </div>
    </section>
  );
}

function Item({ icon: Icon, label, value }: { icon: typeof MapPin; label: string; value: string }) {
  return (
    <div className="flex gap-4 items-start">
      <div className="w-10 h-10 rounded-xl bg-card border border-border flex items-center justify-center">
        <Icon size={18} className="text-accent" />
      </div>
      <div>
        <p className="text-xs uppercase tracking-widest text-muted-foreground">{label}</p>
        <p className="font-display text-lg mt-0.5">{value}</p>
      </div>
    </div>
  );
}
