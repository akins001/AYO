import { useState, type FormEvent } from "react";
import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  "Lash Extensions",
  "Acrylic Nails",
  "Braids & Frontal Install",
  "Dreadlocks",
  "Body Piercing",
  "Makeup Services",
];

const WHATSAPP = "2349018167212";

export function Booking() {
  const [form, setForm] = useState({ name: "", phone: "", service: services[0], date: "" });

  function submit(e: FormEvent) {
    e.preventDefault();
    const msg = `Hi AYO Beauty Empire! I'd like to book:%0A%0AName: ${form.name}%0APhone: ${form.phone}%0AService: ${form.service}%0APreferred date: ${form.date}`;
    window.open(`https://wa.me/${WHATSAPP}?text=${msg}`, "_blank");
  }

  return (
    <section id="booking" className="py-20 lg:py-28">
      <div className="max-w-6xl mx-auto px-5 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="bg-card border border-border rounded-[2rem] overflow-hidden grid lg:grid-cols-5 shadow-[var(--shadow-soft)]"
        >
          <div className="lg:col-span-2 p-8 lg:p-12 bg-gold-gradient text-primary">
            <span className="text-xs uppercase tracking-[0.25em]">Book your spot</span>
            <h2 className="font-display text-4xl md:text-5xl mt-3 leading-tight">
              Ready to glow?
            </h2>
            <p className="mt-5 text-primary/80">
              Reserve your appointment in seconds. We'll confirm by WhatsApp within minutes.
            </p>
            <a
              href={`https://wa.me/${WHATSAPP}`}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full text-sm uppercase tracking-widest hover:opacity-90"
            >
              <MessageCircle size={16} /> Chat on WhatsApp
            </a>
          </div>

          <form onSubmit={submit} className="lg:col-span-3 p-8 lg:p-12 space-y-5">
            <Field label="Full Name">
              <input
                required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="input" placeholder="Your name"
              />
            </Field>
            <Field label="Phone Number">
              <input
                required type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="input" placeholder="+234..."
              />
            </Field>
            <Field label="Service">
              <select
                value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })}
                className="input"
              >
                {services.map((s) => <option key={s}>{s}</option>)}
              </select>
            </Field>
            <Field label="Preferred Date">
              <input
                required type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="input"
              />
            </Field>
            <button type="submit" className="w-full px-7 py-4 rounded-full bg-primary text-primary-foreground text-sm uppercase tracking-widest hover:opacity-90 transition">
              Confirm via WhatsApp
            </button>
          </form>
        </motion.div>
      </div>

      <style>{`
        .input {
          width: 100%;
          padding: 0.85rem 1rem;
          background: var(--color-background);
          border: 1px solid var(--color-border);
          border-radius: 0.75rem;
          font-size: 0.9rem;
          outline: none;
          transition: border-color .2s;
        }
        .input:focus { border-color: var(--color-accent); }
      `}</style>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{label}</span>
      <div className="mt-2">{children}</div>
    </label>
  );
}
