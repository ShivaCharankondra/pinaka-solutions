import { Reveal } from "../Reveal";
import { SectionHeader } from "./SectionHeader";
import { Link } from "@tanstack/react-router";
import {
  Code2, Cloud, Brain, LineChart, Database, BarChart3,
  UserSearch, Workflow, Compass, Boxes, ArrowUpRight,
} from "lucide-react";

export const SERVICES = [
  { icon: Code2, title: "Software Development", desc: "Custom enterprise software, web & mobile apps, SaaS platforms, and API integrations.", points: ["Custom enterprise software", "Web applications", "Mobile applications", "SaaS development", "API integrations"] },
  { icon: Cloud, title: "Cloud Solutions", desc: "End-to-end AWS, Azure and GCP migration, cloud security, and modern DevOps.", points: ["AWS, Azure, Google Cloud", "Migration & modernization", "Cloud Security", "DevOps & SRE"] },
  { icon: Brain, title: "Artificial Intelligence", desc: "Generative AI, chatbots, computer vision, LLM integration and AI-driven automation.", points: ["Generative AI", "Chatbots", "AI Automation", "LLM Integration", "Computer Vision"] },
  { icon: LineChart, title: "Machine Learning", desc: "Predictive analytics, recommendation systems and business forecasting at scale.", points: ["Predictive Analytics", "Recommendation Systems", "Business Forecasting", "Model Development"] },
  { icon: Database, title: "Data Engineering", desc: "Modern ETL, data warehousing, big data and lakehouse architectures.", points: ["ETL Pipelines", "Data Warehousing", "Apache Spark · Databricks", "Delta Lake · Lakehouse"] },
  { icon: BarChart3, title: "Analytics & BI", desc: "Power BI, Tableau, interactive dashboards and business intelligence platforms.", points: ["Power BI", "Tableau", "Business Intelligence", "Interactive Dashboards"] },
  { icon: UserSearch, title: "Recruitment & Staffing", desc: "Permanent hiring, contract staffing, executive search and global recruitment.", points: ["Permanent Hiring", "Contract Staffing", "Executive Search", "Campus & Global Hiring"] },
  { icon: Workflow, title: "Digital Transformation", desc: "Legacy modernization, enterprise automation and workflow optimization.", points: ["Legacy Modernization", "Enterprise Automation", "Workflow Optimization"] },
  { icon: Compass, title: "Technology Consulting", desc: "Architecture design, technology strategy and end-to-end digital consulting.", points: ["Architecture Design", "Technology Strategy", "Digital Consulting"] },
  { icon: Boxes, title: "Software Engineering", desc: "Enterprise applications, API development, microservices and system architecture.", points: ["Enterprise Applications", "API Development", "Microservices", "System Architecture"] },
];

export function Services({ limit }: { limit?: number }) {
  const items = limit ? SERVICES.slice(0, limit) : SERVICES;
  return (
    <section id="services" className="relative py-24 sm:py-32 overflow-hidden">
      <div aria-hidden className="absolute inset-0 -z-10 [background-image:radial-gradient(circle_at_20%_10%,oklch(0.95_0.04_220)_0%,transparent_45%),radial-gradient(circle_at_85%_85%,oklch(0.95_0.05_140)_0%,transparent_45%)]" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          eyebrow="What We Do"
          title={<>End-to-end services for <span className="text-gradient-brand">modern enterprises</span></>}
          subtitle="From product strategy to global hiring — a single partner for every digital and talent need."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.05}>
              <article className="group relative h-full overflow-hidden rounded-3xl glass p-7 shadow-elegant hover:-translate-y-1.5 transition-all duration-300">
                <div aria-hidden className="absolute -top-20 -right-20 h-48 w-48 rounded-full gradient-brand opacity-0 blur-3xl group-hover:opacity-25 transition-opacity duration-500" />

                <div className="relative">
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl gradient-brand text-white shadow-glow">
                    <s.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 text-xl font-semibold text-brand-navy">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                  {s.points && (
                    <ul className="mt-5 space-y-1.5">
                      {s.points.slice(0, 4).map((p) => (
                        <li key={p} className="flex items-center gap-2 text-sm text-brand-navy/80">
                          <span className="h-1.5 w-1.5 rounded-full bg-brand-green" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  )}
                  <Link
                    to="/services"
                    className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-brand-blue group/link"
                  >
                    Read more
                    <ArrowUpRight className="h-4 w-4 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}