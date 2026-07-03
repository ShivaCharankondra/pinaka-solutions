import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero } from "@/components/sections/PageHero";
import { Reveal } from "@/components/Reveal";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Pinaka Solutions" },
      { name: "description", content: "Talk to Pinaka Solutions about your next software, AI, cloud, data or talent initiative." },
      { property: "og:title", content: "Contact Pinaka Solutions" },
      { property: "og:description", content: "Start a conversation with our team." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

const SERVICES = [
  "Software Development", "Cloud Solutions", "Artificial Intelligence",
  "Machine Learning", "Data Engineering", "Analytics & BI",
  "Recruitment & Staffing", "Digital Transformation", "Technology Consulting",
];

function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={<>Let's start <span className="text-brand-accent">building</span> together</>}
        subtitle="Tell us about your goals — we'll respond within one business day."
      />

      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 grid gap-10 lg:grid-cols-5">
          {/* Form */}
          <Reveal className="lg:col-span-3">
            <div className="rounded-3xl glass p-8 sm:p-10 shadow-elegant">
              {sent ? (
                <div className="text-center py-10">
                  <CheckCircle2 className="mx-auto h-14 w-14 text-brand-green" />
                  <h3 className="mt-4 text-2xl font-bold text-brand-navy">Redirecting...</h3>
                  <p className="mt-2 text-muted-foreground">Opening WhatsApp to continue your conversation.</p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => { 
                    e.preventDefault(); 
                    const formData = new FormData(e.currentTarget);
                    const name = formData.get("name");
                    const email = formData.get("email");
                    const phone = formData.get("phone");
                    const company = formData.get("company");
                    const service = formData.get("service");
                    const message = formData.get("message");
                    
                    const text = `Hi, I am ${name}${company ? ` from ${company}` : ''}.
Email: ${email}
Phone: ${phone || "N/A"}
Interested in: ${service}

Message:
${message}`;
                    
                    const whatsappUrl = `https://wa.me/19892592071?text=${encodeURIComponent(text)}`;
                    window.open(whatsappUrl, "_blank");
                    setSent(true);
                  }}
                  className="grid gap-5 sm:grid-cols-2"
                >
                  <Field label="Name" name="name" required />
                  <Field label="Email" name="email" type="email" required />
                  <Field label="Phone" name="phone" type="tel" />
                  <Field label="Company" name="company" />
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold uppercase tracking-widest text-brand-navy/70">Service</label>
                    <select name="service" className="mt-2 w-full h-12 rounded-xl border border-border bg-white px-4 text-sm text-brand-navy focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/15 outline-none transition-all">
                      {SERVICES.map((s) => <option key={s}>{s}</option>)}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold uppercase tracking-widest text-brand-navy/70">Message</label>
                    <textarea name="message" required rows={5} className="mt-2 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-brand-navy focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/15 outline-none transition-all resize-none" />
                  </div>
                  <div className="sm:col-span-2">
                    <button type="submit" className="inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-full gradient-brand px-8 text-sm font-semibold text-white shadow-glow hover:brightness-110 transition-all">
                      Send Message <Send className="h-4 w-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>

          {/* Contact info + map */}
          <Reveal delay={0.1} className="lg:col-span-2 flex flex-col gap-6">
            <div className="rounded-3xl bg-brand-navy text-white p-8 shadow-elegant relative overflow-hidden">
              <div aria-hidden className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-brand-green/30 blur-3xl" />
              <div className="relative">
                <h3 className="text-xl font-bold">Get in touch</h3>
                <ul className="mt-6 space-y-5">
                  <Info icon={MapPin} label="Office" value="Global HQ — Enterprise Tower" />
                  <Info icon={Mail} label="Email" value={<a href="mailto:Pinakasolutionhr@gmail.com" className="hover:text-brand-accent transition-colors">Pinakasolutionhr@gmail.com</a>} />
                  <Info icon={Phone} label="Phone" value={<a href="tel:+19892592071" className="hover:text-brand-accent transition-colors">+1 (989) 259-2071</a>} />
                  <Info icon={Clock} label="Working Hours" value="Mon–Fri, 9:00 — 19:00 (24/7 support)" />
                </ul>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl shadow-elegant border border-border">
              <iframe
                title="Map"
                src="https://www.openstreetmap.org/export/embed.html?bbox=-74.02%2C40.70%2C-73.96%2C40.74&layer=mapnik"
                className="h-72 w-full"
                loading="lazy"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function Field({ label, name, type = "text", required }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label className="block text-xs font-semibold uppercase tracking-widest text-brand-navy/70">
        {label}{required && <span className="text-brand-green"> *</span>}
      </label>
      <input
        type={type}
        name={name}
        required={required}
        className="mt-2 w-full h-12 rounded-xl border border-border bg-white px-4 text-sm text-brand-navy focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/15 outline-none transition-all"
      />
    </div>
  );
}

function Info({ icon: Icon, label, value }: { icon: React.ComponentType<{ className?: string }>; label: string; value: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 border border-white/15 text-brand-accent">
        <Icon className="h-4 w-4" />
      </div>
      <div>
        <div className="text-xs uppercase tracking-widest text-white/60">{label}</div>
        <div className="text-sm text-white mt-0.5">{value}</div>
      </div>
    </li>
  );
}