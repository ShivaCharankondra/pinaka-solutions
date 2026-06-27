import { Reveal } from "../Reveal";
import { SectionHeader } from "./SectionHeader";
import {
  HeartPulse, Landmark, Building, ShieldCheck, Factory, ShoppingBag,
  GraduationCap, Radio, Scale, Truck, Zap, Home,
} from "lucide-react";

export const INDUSTRIES = [
  { icon: HeartPulse, name: "Healthcare" },
  { icon: Landmark, name: "Finance" },
  { icon: Building, name: "Banking" },
  { icon: ShieldCheck, name: "Insurance" },
  { icon: Factory, name: "Manufacturing" },
  { icon: ShoppingBag, name: "Retail" },
  { icon: GraduationCap, name: "Education" },
  { icon: Radio, name: "Telecommunications" },
  { icon: Scale, name: "Government" },
  { icon: Truck, name: "Logistics" },
  { icon: Zap, name: "Energy" },
  { icon: Home, name: "Real Estate" },
];

export function Industries() {
  return (
    <section id="industries" className="py-24 sm:py-32 bg-brand-light/60">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          eyebrow="Industries"
          title={<>Domain depth across <span className="text-gradient-brand">every sector</span></>}
          subtitle="Specialized teams that speak the language of your industry from day one."
        />
        <div className="mt-16 grid gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {INDUSTRIES.map((ind, i) => (
            <Reveal key={ind.name} delay={i * 0.03}>
              <div className="group relative overflow-hidden rounded-2xl border border-border bg-white p-6 hover:border-transparent hover:shadow-elegant transition-all duration-300">
                <div aria-hidden className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity gradient-brand" />
                <div className="relative flex items-center gap-4">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl gradient-brand-soft text-brand-blue group-hover:bg-white/15 group-hover:text-white transition-colors">
                    <ind.icon className="h-5 w-5" />
                  </div>
                  <div className="font-semibold text-brand-navy group-hover:text-white transition-colors">{ind.name}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}