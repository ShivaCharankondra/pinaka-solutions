import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/sections/PageHero";
import { Industries } from "@/components/sections/Industries";
import { Stats } from "@/components/sections/Stats";
import { CTA } from "@/components/sections/CTA";

export const Route = createFileRoute("/industries")({
  head: () => ({
    meta: [
      { title: "Industries — Pinaka Solutions" },
      { name: "description", content: "Specialized expertise across healthcare, finance, banking, insurance, manufacturing, retail, education, telecom, government, logistics, energy and real estate." },
      { property: "og:title", content: "Industries — Pinaka Solutions" },
      { property: "og:description", content: "Industry-specialized engineering and talent solutions." },
      { property: "og:url", content: "/industries" },
    ],
    links: [{ rel: "canonical", href: "/industries" }],
  }),
  component: IndustriesPage,
});

function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title={<>Domain expertise that <span className="text-brand-accent">accelerates</span> outcomes</>}
        subtitle="From regulated finance to global logistics, our teams ship value from week one."
      />
      <Industries />
      <Stats />
      <CTA />
    </>
  );
}