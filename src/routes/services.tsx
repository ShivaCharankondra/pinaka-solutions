import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/sections/PageHero";
import { Services } from "@/components/sections/Services";
import { Process } from "@/components/sections/Process";
import { TechMarquee } from "@/components/sections/TechMarquee";
import { CTA } from "@/components/sections/CTA";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Pinaka Solutions" },
      { name: "description", content: "Software, cloud, AI, ML, data engineering, analytics, recruitment, digital transformation and technology consulting for enterprises." },
      { property: "og:title", content: "Services — Pinaka Solutions" },
      { property: "og:description", content: "End-to-end enterprise technology and talent services." },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={<>One partner for <span className="text-brand-accent">software</span>, <span className="text-brand-accent">data</span> and <span className="text-brand-accent">talent</span></>}
        subtitle="Senior teams, modern platforms and proven delivery — across every layer of your stack."
      />
      <Services />
      <TechMarquee />
      <Process />
      <CTA />
    </>
  );
}