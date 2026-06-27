import { Reveal } from "../Reveal";
import { SectionHeader } from "./SectionHeader";
import { Search, ClipboardList, PenTool, Code2, Rocket, LifeBuoy } from "lucide-react";

const STEPS = [
  { icon: Search, title: "Discover", body: "Deep-dive workshops, stakeholder alignment, opportunity mapping." },
  { icon: ClipboardList, title: "Plan", body: "Roadmap, architecture, success metrics and delivery model." },
  { icon: PenTool, title: "Design", body: "Experience, systems and interface design — built to scale." },
  { icon: Code2, title: "Develop", body: "Senior engineering pods shipping production-grade software." },
  { icon: Rocket, title: "Deploy", body: "Cloud-native release, observability and zero-downtime rollout." },
  { icon: LifeBuoy, title: "Support", body: "24/7 monitoring, optimization and continuous evolution." },
];

export function Process() {
  return (
    <section className="relative py-24 sm:py-32 bg-brand-navy text-white overflow-hidden">
      <div aria-hidden className="absolute inset-0 [background-image:radial-gradient(circle_at_70%_20%,rgba(122,201,67,0.18),transparent_50%),radial-gradient(circle_at_20%_80%,rgba(11,45,99,0.7),transparent_50%)]" />
      <div aria-hidden className="absolute inset-0 opacity-[0.05] [background-image:linear-gradient(rgba(255,255,255,.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.6)_1px,transparent_1px)] [background-size:48px_48px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          eyebrow="Our Process"
          invert
          title={<>A proven path from <span className="text-brand-accent">idea</span> to <span className="text-brand-accent">impact</span></>}
          subtitle="Six disciplined phases. One predictable outcome — software and teams that perform."
        />

        <div className="relative mt-20">
          {/* connecting line */}
          <div aria-hidden className="hidden lg:block absolute left-0 right-0 top-12 h-px bg-gradient-to-r from-transparent via-brand-accent/60 to-transparent" />

          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
            {STEPS.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.07}>
                <li className="group relative h-full">
                  <div className="relative flex flex-col items-start gap-4 rounded-2xl glass-dark p-6 hover:-translate-y-1 transition-all duration-300">
                    <div className="flex items-center gap-3">
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl gradient-brand text-white shadow-glow">
                        <step.icon className="h-5 w-5" />
                      </div>
                      <span className="text-xs font-mono tracking-widest text-brand-accent">0{i + 1}</span>
                    </div>
                    <h3 className="text-lg font-semibold">{step.title}</h3>
                    <p className="text-sm text-white/70 leading-relaxed">{step.body}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}