import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/sections/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { MapPin, Briefcase, Clock, ArrowUpRight } from "lucide-react";
import life1 from "@/assets/life-1.jpg";
import life2 from "@/assets/life-2.jpg";
import life3 from "@/assets/life-3.jpg";
import life4 from "@/assets/life-4.jpg";

const OPENINGS = [
  { title: "Software Developer", exp: "2-4 yrs", loc: "Remote / Hybrid", type: "Full-time" },
  { title: "Software Engineer", exp: "3-6 yrs", loc: "Global", type: "Full-time" },
  { title: "Frontend Developer", exp: "2-5 yrs", loc: "Remote", type: "Full-time" },
  { title: "Backend Developer", exp: "3-6 yrs", loc: "Remote / Hybrid", type: "Full-time" },
  { title: "Full Stack Developer", exp: "3-7 yrs", loc: "Global", type: "Full-time" },
  { title: "AI Engineer", exp: "3-6 yrs", loc: "Remote", type: "Full-time" },
  { title: "Machine Learning Engineer", exp: "3-7 yrs", loc: "Global", type: "Full-time" },
  { title: "Data Analyst", exp: "2-4 yrs", loc: "Hybrid", type: "Full-time" },
  { title: "Data Scientist", exp: "3-6 yrs", loc: "Remote", type: "Full-time" },
  { title: "Big Data Engineer", exp: "4-7 yrs", loc: "Global", type: "Full-time" },
  { title: "Cloud Engineer", exp: "3-6 yrs", loc: "Remote / Hybrid", type: "Full-time" },
  { title: "DevOps Engineer", exp: "3-6 yrs", loc: "Remote", type: "Full-time" },
  { title: "QA Engineer", exp: "2-5 yrs", loc: "Hybrid", type: "Full-time" },
  { title: "Business Analyst", exp: "3-6 yrs", loc: "Global", type: "Full-time" },
  { title: "HR Recruiter", exp: "2-4 yrs", loc: "Hybrid", type: "Full-time" },
];

const GALLERY = [
  { src: life1, label: "Office culture" },
  { src: life2, label: "Learning" },
  { src: life3, label: "Team events" },
  { src: life4, label: "Innovation" },
];

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers — Join Pinaka Solutions" },
      { name: "description", content: "Build the future of enterprise technology. Explore open roles in engineering, AI, data, cloud and recruitment at Pinaka Solutions." },
      { property: "og:title", content: "Careers at Pinaka Solutions" },
      { property: "og:description", content: "Open roles across engineering, AI, data, cloud and recruitment." },
      { property: "og:url", content: "/careers" },
    ],
    links: [{ rel: "canonical", href: "/careers" }],
  }),
  component: CareersPage,
});

function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title={<>Join the team building <span className="text-brand-accent">tomorrow's</span> enterprise</>}
        subtitle="Work alongside senior engineers, scientists and designers solving problems that matter — for some of the world's most ambitious companies."
      />

      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeader
            eyebrow="Current Openings"
            title={<>We're hiring across <span className="text-gradient-brand">every discipline</span></>}
            subtitle="Don't see your role? Send us your story anyway."
          />

          <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {OPENINGS.map((o, i) => (
              <Reveal key={o.title} delay={(i % 6) * 0.04}>
                <article className="group relative h-full overflow-hidden rounded-2xl glass p-6 shadow-elegant hover:-translate-y-1 transition-all duration-300">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-semibold text-brand-navy">{o.title}</h3>
                    <span className="rounded-full bg-brand-green/10 text-brand-green text-[10px] font-bold uppercase tracking-widest px-2 py-1">Open</span>
                  </div>
                  <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-center gap-2"><Briefcase className="h-4 w-4 text-brand-blue" /> {o.exp} experience</li>
                    <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-brand-blue" /> {o.loc}</li>
                    <li className="flex items-center gap-2"><Clock className="h-4 w-4 text-brand-blue" /> {o.type}</li>
                  </ul>
                  <a href="mailto:careers@pinakasolutions.com" className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-brand-blue group/link">
                    Apply Now <ArrowUpRight className="h-4 w-4 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                  </a>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-32 bg-brand-light/60">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeader
            eyebrow="Life at Pinaka"
            title={<>People-first. <span className="text-gradient-brand">Always</span>.</>}
            subtitle="A culture of learning, ownership and genuine warmth."
          />
          <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {GALLERY.map((g, i) => (
              <Reveal key={g.label} delay={i * 0.06}>
                <figure className="group relative overflow-hidden rounded-3xl shadow-elegant aspect-[4/5]">
                  <img src={g.src} alt={g.label} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" width={1200} height={900} />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 via-brand-navy/20 to-transparent" />
                  <figcaption className="absolute bottom-4 left-4 text-white font-semibold tracking-wide">{g.label}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}