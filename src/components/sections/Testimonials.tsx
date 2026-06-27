import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const TS = [
  {
    quote: "Pinaka's engineering pod replaced an entire vendor for us. Same velocity, dramatically better quality, half the friction.",
    name: "Aisha Verma",
    title: "VP Engineering, FinScale",
    company: "FINSCALE",
  },
  {
    quote: "The cloud migration was clean, predictable and on-time. Their architects genuinely care about long-term operability.",
    name: "Marco Lehmann",
    title: "CTO, Northwind Health",
    company: "NORTHWIND",
  },
  {
    quote: "Their recruitment team filled three senior data roles in under four weeks. The bar they hold candidates to is unmatched.",
    name: "Priya Nair",
    title: "Chief People Officer, Helix",
    company: "HELIX",
  },
];

export function Testimonials() {
  const [i, setI] = useState(0);
  const next = () => setI((v) => (v + 1) % TS.length);
  const prev = () => setI((v) => (v - 1 + TS.length) % TS.length);
  const t = TS[i];

  return (
    <section className="py-24 sm:py-32 bg-brand-light/60">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <SectionHeader
          eyebrow="Testimonials"
          title={<>What <span className="text-gradient-brand">leaders</span> say</>}
        />

        <div className="relative mt-14">
          <div className="relative rounded-3xl glass p-8 sm:p-12 shadow-elegant overflow-hidden">
            <Quote className="absolute -top-2 right-6 h-32 w-32 text-brand-blue/5" />

            <AnimatePresence mode="wait">
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.5 }}
              >
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, k) => (
                    <Star key={k} className="h-4 w-4 fill-brand-green text-brand-green" />
                  ))}
                </div>
                <blockquote className="mt-6 text-xl sm:text-2xl font-medium text-brand-navy leading-relaxed">
                  "{t.quote}"
                </blockquote>
                <div className="mt-8 flex items-center gap-4">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full gradient-brand text-white font-bold">
                    {t.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <div className="font-semibold text-brand-navy">{t.name}</div>
                    <div className="text-sm text-muted-foreground">{t.title}</div>
                  </div>
                  <div className="ml-auto hidden sm:block text-xs font-bold tracking-[0.3em] text-brand-navy/40">
                    {t.company}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <div className="flex gap-2">
              {TS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setI(idx)}
                  className={["h-1.5 rounded-full transition-all", idx === i ? "w-8 bg-brand-blue" : "w-3 bg-brand-blue/20 hover:bg-brand-blue/40"].join(" ")}
                  aria-label={`Show testimonial ${idx + 1}`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button onClick={prev} aria-label="Previous" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white hover:bg-brand-light transition-colors">
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button onClick={next} aria-label="Next" className="inline-flex h-10 w-10 items-center justify-center rounded-full gradient-brand text-white hover:brightness-110 transition-all">
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}