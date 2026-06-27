import { Counter, Reveal } from "../Reveal";

const STATS = [
  { value: 100, suffix: "+", label: "Projects Delivered" },
  { value: 98, suffix: "%", label: "Client Satisfaction" },
  { value: 50, suffix: "+", label: "Enterprise Clients" },
  { value: 10, suffix: "+", label: "Years Experience" },
  { value: 24, suffix: "/7", label: "Global Support" },
];

export function Stats() {
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2.5rem] gradient-brand p-10 sm:p-14 text-white shadow-elegant">
          <div aria-hidden className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div aria-hidden className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-brand-accent/30 blur-3xl" />

          <Reveal>
            <div className="text-center max-w-2xl mx-auto">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-3 py-1 text-xs uppercase tracking-widest font-semibold">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-accent" /> Why Clients Trust Us
              </div>
              <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                Numbers that reflect the work
              </h2>
            </div>
          </Reveal>

          <div className="relative mt-14 grid grid-cols-2 sm:grid-cols-5 gap-y-10 gap-x-6">
            {STATS.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.07}>
                <div className="text-center">
                  <div className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
                    <Counter to={s.value} suffix={s.suffix} />
                  </div>
                  <div className="mt-2 text-sm text-white/80 uppercase tracking-widest">{s.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}