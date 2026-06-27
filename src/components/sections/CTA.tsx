import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Reveal } from "../Reveal";

export function CTA() {
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-brand-navy text-white p-10 sm:p-16 shadow-elegant">
            <div aria-hidden className="absolute -top-32 -left-20 h-96 w-96 rounded-full bg-brand-blue/40 blur-3xl animate-float-orb" />
            <div aria-hidden className="absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-brand-green/40 blur-3xl animate-float-orb" />

            <div className="relative grid gap-10 lg:grid-cols-2 items-center">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs uppercase tracking-widest font-semibold">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-accent" /> Let's Build
                </div>
                <h2 className="mt-5 text-3xl sm:text-5xl font-bold leading-tight">
                  Ready to scale with <span className="text-brand-accent">Pinaka</span>?
                </h2>
                <p className="mt-5 text-white/75 max-w-xl text-lg leading-relaxed">
                  Whether it's a single hire or a global transformation — we'd
                  love to hear what you're building.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 lg:justify-end">
                <Link to="/contact" className="inline-flex h-12 items-center gap-2 rounded-full gradient-brand px-7 text-sm font-semibold text-white shadow-glow hover:brightness-110 transition-all">
                  Get Started <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/services" className="inline-flex h-12 items-center rounded-full border border-white/20 bg-white/5 px-7 text-sm font-semibold text-white hover:bg-white/10 transition-colors">
                  Explore Services
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}