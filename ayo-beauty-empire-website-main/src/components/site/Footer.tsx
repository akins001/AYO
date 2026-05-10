import { Instagram, Phone, Mail, Clock } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-5 lg:px-10 py-16 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <p className="font-display text-2xl">
            AYO <span className="text-gradient-gold">Beauty Empire</span>
          </p>
          <p className="mt-4 text-primary-foreground/70 max-w-sm text-sm leading-relaxed">
            Premium beauty services in Kubwa, Abuja. Lash extensions, acrylic nails,
            braids, frontal installation, dreadlocks, piercing & makeup.
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-accent">Connect</p>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <Instagram size={14} className="text-accent" />
              <a href="https://instagram.com/ayo4nails" target="_blank" rel="noreferrer" className="hover:text-accent">@ayo4nails</a>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={14} className="text-accent" />
              <a href="tel:+2349018167212" className="hover:text-accent">+234 901 816 7212</a>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={14} className="text-accent" />
              <a href="mailto:hello@ayobeautyempire.com" className="hover:text-accent">hello@ayobeautyempire.com</a>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-accent">Hours</p>
          <ul className="mt-4 space-y-2 text-sm text-primary-foreground/80">
            <li className="flex items-center gap-2"><Clock size={14} /> Mon – Sat · 9 AM – 8 PM</li>
            <li className="pl-6">Sunday · By appointment</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10 py-6 text-center text-xs text-primary-foreground/50">
        © {new Date().getFullYear()} AYO Beauty Empire · Kubwa, Abuja. All rights reserved.
      </div>
    </footer>
  );
}
