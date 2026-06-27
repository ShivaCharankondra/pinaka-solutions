import { SectionHeader } from "./SectionHeader";

const TECH = [
  "React", "Next.js", "Node.js", "Python", "Java", ".NET", "Flutter",
  "AWS", "Azure", "Google Cloud", "Docker", "Kubernetes",
  "MongoDB", "PostgreSQL", "MySQL", "Snowflake", "Databricks",
  "Power BI", "TensorFlow", "PyTorch", "OpenAI", "LangChain",
];

export function TechMarquee() {
  const row = [...TECH, ...TECH];
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technologies"
          title={<>The <span className="text-gradient-brand">modern stack</span> we build with</>}
          subtitle="A best-in-class toolkit, applied with senior engineering rigor."
        />
      </div>

      <div className="relative mt-16 overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent z-10" />
        <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent z-10" />

        <div className="flex w-max animate-marquee gap-4">
          {row.map((t, i) => (
            <div
              key={`${t}-${i}`}
              className="shrink-0 rounded-2xl border border-border bg-white px-6 py-4 text-sm font-semibold text-brand-navy shadow-sm hover:shadow-elegant hover:-translate-y-0.5 transition-all"
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}