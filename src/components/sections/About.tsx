import aboutImg from "@/assets/about-office.jpg";
import { Reveal } from "../Reveal";
import { Target, Eye, Heart } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const PILLARS = [
  { icon: Target, title: "Mission", body: "Empower enterprises to accelerate growth through scalable technology and exceptional talent." },
  { icon: Eye, title: "Vision", body: "Be the most trusted global partner for digital transformation and human capital innovation." },
  { icon: Heart, title: "Values", body: "Integrity, excellence, innovation, and an unwavering commitment to client success." },
];

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32 overflow-hidden">
      <div aria-hidden className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-brand-blue/10 blur-3xl" />
      <div aria-hidden className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-brand-green/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-12 items-center">
          <Reveal className="lg:col-span-5">
            <div className="relative">
              <div className="absolute -inset-4 rounded-[2rem] gradient-brand opacity-15 blur-2xl" />
              <div className="relative overflow-hidden rounded-[2rem] shadow-elegant">
                <img
                  src={aboutImg}
                  alt="Pinaka Solutions team in a modern corporate office"
                  className="aspect-[4/5] h-full w-full object-cover"
                  loading="lazy"
                  width={1400}
                  height={1600}
                />
              </div>
              <div className="absolute -bottom-6 -right-6 hidden sm:block">
                <div className="rounded-2xl glass px-5 py-4 shadow-elegant">
                  <div className="text-3xl font-bold text-gradient-brand">10+</div>
                  <div className="text-xs uppercase tracking-widest text-brand-navy/70">Years of impact</div>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <SectionHeader
              eyebrow="About Pinaka Solutions"
              align="left"
              title={<>A next-generation <span className="text-gradient-brand">technology & talent</span> partner</>}
            />
            <Reveal delay={0.15}>
              <div className="mt-6 space-y-5 text-base sm:text-lg text-muted-foreground leading-relaxed">
                <p>
                  Pinaka Solutions is a next-generation technology consulting and
                  talent solutions company helping businesses embrace digital
                  transformation through cutting-edge software engineering, AI,
                  cloud computing, data analytics, and professional staffing.
                </p>
                <p>
                  We partner with organizations to build scalable digital
                  products, modernize legacy systems, optimize operations, and
                  connect businesses with exceptional talent worldwide.
                </p>
              </div>
            </Reveal>

            <div className="mt-10 grid sm:grid-cols-3 gap-4">
              {PILLARS.map((p, i) => (
                <Reveal key={p.title} delay={0.2 + i * 0.08}>
                  <div className="group h-full rounded-2xl border border-border bg-white p-6 hover:-translate-y-1 hover:shadow-elegant transition-all duration-300">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl gradient-brand text-white shadow-glow">
                      <p.icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-brand-navy">{p.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{p.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}