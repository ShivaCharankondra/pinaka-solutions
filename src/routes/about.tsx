import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/sections/PageHero";
import { About } from "@/components/sections/About";
import { WhyChoose } from "@/components/sections/WhyChoose";
import { Stats } from "@/components/sections/Stats";
import { Process } from "@/components/sections/Process";
import { CTA } from "@/components/sections/CTA";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Pinaka Solutions" },
      { name: "description", content: "A next-generation technology consulting and talent solutions company partnering with enterprises worldwide." },
      { property: "og:title", content: "About Pinaka Solutions" },
      { property: "og:description", content: "Mission, vision, values and the people behind Pinaka Solutions." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title={<>Engineered for <span className="text-brand-accent">impact</span>. Built on <span className="text-brand-accent">trust</span>.</>}
        subtitle="We are a global team of technologists, designers, data scientists and talent partners united by a single goal — helping enterprises move faster, safer and smarter."
      />
      <About />
      <Stats />
      <WhyChoose />
      <Process />
      <CTA />
    </>
  );
}