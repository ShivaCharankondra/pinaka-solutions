import { Reveal } from "../Reveal";
import { SectionHeader } from "./SectionHeader";
import { Building2, BadgeCheck, Lightbulb, Users, GitBranch, Headphones } from "lucide-react";

const ITEMS = [
  { icon: Building2, title: "Enterprise Expertise", body: "Decades of combined experience delivering mission-critical systems for Fortune 1000 leaders." },
  { icon: BadgeCheck, title: "Certified Professionals", body: "AWS, Azure, GCP, Databricks and security-certified engineers across every discipline." },
  { icon: Lightbulb, title: "Innovation Driven", body: "We build with the latest in AI, data and cloud — not yesterday's playbook." },
  { icon: Users, title: "Client-Centric Delivery", body: "Dedicated pods, transparent communication, measurable outcomes — every engagement." },
  { icon: GitBranch, title: "Agile Methodology", body: "Iterative delivery, continuous discovery, and built-in quality from day one." },
  { icon: Headphones, title: "24/7 Global Support", body: "Around-the-clock coverage across regions with senior on-call response." },
];

export function WhyChoose() {
  return (
    <section className="relative py-24 sm:py-32 bg-brand-light/60">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          eyebrow="Why Choose Us"
          title={<>Built for the world's most <span className="text-gradient-brand">demanding</span> organizations</>}
          subtitle="Six reasons enterprise leaders entrust Pinaka with their most important initiatives."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.06}>
              <div className="group relative h-full overflow-hidden rounded-3xl">
                <div className="absolute inset-0 rounded-3xl p-px gradient-brand opacity-0 group-hover:opacity-100 transition-opacity duration-500" aria-hidden />
                <div className="relative h-full rounded-3xl bg-white border border-border p-7 hover:shadow-elegant hover:-translate-y-1 transition-all duration-300">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl gradient-brand-soft text-brand-blue">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-brand-navy">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}