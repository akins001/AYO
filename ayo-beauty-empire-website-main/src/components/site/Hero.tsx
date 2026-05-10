import hero from "@/assets/hero-salon.jpg";
import { Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section id="top" className="relative pt-24 lg:pt-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 lg:px-10 grid lg:grid-cols-2 gap-12 items-center py-12 lg:py-20">
        <motion.div
          initial="hidden"
          animate="show"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } } }}
        >
          <motion.span
            variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } }}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-muted-foreground mb-6"
          >
            <Sparkles size={14} className="text-accent" />
            Kubwa · Abuja
          </motion.span>
          <motion.h1
            variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } } }}
            className="font-display text-5xl md:text-6xl lg:text-7xl leading-[1.05]"
          >
            Premium Beauty Services in <span className="text-gradient-gold">Kubwa, Abuja</span>
          </motion.h1>
          <motion.p
            variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } } }}
            className="mt-6 text-base md:text-lg text-muted-foreground max-w-lg"
          >
            Lashes, Nails, Braids, Frontal Installation & More — all in one place.
            Look effortlessly luxe, every day.
          </motion.p>
          <motion.div
            variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } } }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <a href="#booking" className="px-7 py-3.5 rounded-full bg-primary text-primary-foreground text-sm uppercase tracking-widest hover:-translate-y-0.5 transition-transform shadow-[var(--shadow-soft)]">
              Book Appointment
            </a>
            <a href="#services" className="px-7 py-3.5 rounded-full border border-foreground/20 text-sm uppercase tracking-widest hover:bg-secondary transition">
              View Services
            </a>
          </motion.div>
          <motion.div
            variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } } }}
            className="mt-10 flex items-center gap-6 text-xs text-muted-foreground"
          >
            <div><span className="text-foreground font-semibold text-lg block font-display">5★</span>Rated by clients</div>
            <div className="w-px h-10 bg-border" />
            <div><span className="text-foreground font-semibold text-lg block font-display">500+</span>Happy babes</div>
            <div className="w-px h-10 bg-border" />
            <div><span className="text-foreground font-semibold text-lg block font-display">6+</span>Beauty services</div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 0.2 }}
          className="relative"
        >
          <motion.div
            className="absolute -inset-4 bg-gold-gradient rounded-[2rem] opacity-20 blur-2xl"
            animate={{ opacity: [0.15, 0.3, 0.15] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
          <div className="relative rounded-[2rem] overflow-hidden shadow-[var(--shadow-luxe)] aspect-[4/5]">
            <img
              src={hero}
              alt="Luxury beauty salon interior in Kubwa Abuja with gold and nude tones"
              width={1536}
              height={1024}
              className="w-full h-full object-cover"
            />
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.6, ease }}
              className="absolute bottom-5 left-5 right-5 backdrop-blur-md bg-background/70 rounded-2xl p-4 border border-white/30"
            >
              <p className="text-xs uppercase tracking-widest text-muted-foreground">Now booking</p>
              <p className="font-display text-lg">Lashes · Nails · Hair · Glam</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
