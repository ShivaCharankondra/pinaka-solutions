import { Reveal } from "../Reveal";
import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-brand-navy text-white pt-40 pb-24 sm:pt-48 sm:pb-32">
      <div aria-hidden className="absolute inset-0 [background-image:radial-gradient(ellipse_at_top,rgba(11,45,99,0.9),transparent_55%),radial-gradient(ellipse_at_bottom,rgba(122,201,67,0.18),transparent_55%)]" />
      <div aria-hidden className="absolute -top-20 -left-20 h-96 w-96 rounded-full bg-brand-blue/40 blur-3xl animate-float-orb" />
      <div aria-hidden className="absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-brand-green/30 blur-3xl animate-float-orb" />
      <div aria-hidden className="absolute inset-0 opacity-[0.05] [background-image:linear-gradient(rgba(255,255,255,.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.6)_1px,transparent_1px)] [background-size:48px_48px]" />

      <div className="relative mx-auto max-w-5xl px-6 lg:px-8 text-center">
        <Reveal>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-widest backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-accent" />
            {eyebrow}
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <h1 className="mt-6 text-4xl sm:text-6xl font-bold leading-tight tracking-tight text-balance">
            {title}
          </h1>
        </Reveal>
        {subtitle && (
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-2xl mx-auto text-base sm:text-lg text-white/75 leading-relaxed">
              {subtitle}
            </p>
          </Reveal>
        )}
        {children && <div className="mt-10">{children}</div>}
      </div>
    </section>
  );
}