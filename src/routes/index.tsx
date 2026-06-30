import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Founder } from "@/components/sections/Founder";
import { WhyChoose } from "@/components/sections/WhyChoose";
import { Services } from "@/components/sections/Services";
import { Industries } from "@/components/sections/Industries";
import { Process } from "@/components/sections/Process";
import { TechMarquee } from "@/components/sections/TechMarquee";
import { Stats } from "@/components/sections/Stats";
import { Testimonials } from "@/components/sections/Testimonials";
import { CTA } from "@/components/sections/CTA";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Pinaka Solutions — Connecting Talent With Opportunity" },
      { name: "description", content: "Enterprise software development, AI, cloud, data engineering and global talent solutions. Pinaka Solutions helps organizations scale faster." },
      { property: "og:title", content: "Pinaka Solutions — Connecting Talent With Opportunity" },
      { property: "og:description", content: "Enterprise software, AI, cloud, data and global talent solutions." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <About />
      <Founder />
      <WhyChoose />
      <Services limit={6} />
      <Process />
      <Industries />
      <TechMarquee />
      <Stats />
      <Testimonials />
      <CTA />
    </>
  );
}
