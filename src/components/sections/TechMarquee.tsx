import { SectionHeader } from "./SectionHeader";
import { 
  FaReact, FaNodeJs, FaPython, FaJava, FaAws, FaDocker, FaDatabase,
  FaMicrosoft, FaChartBar, FaRobot
} from "react-icons/fa";
import { 
  SiNextdotjs, SiDotnet, SiFlutter, SiGooglecloud, 
  SiKubernetes, SiMongodb, SiPostgresql, SiMysql, SiSnowflake, 
  SiDatabricks, SiTensorflow, SiPytorch, SiLangchain 
} from "react-icons/si";

const TECH = [
  { name: "React", icon: FaReact },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "Node.js", icon: FaNodeJs },
  { name: "Python", icon: FaPython },
  { name: "Java", icon: FaJava },
  { name: ".NET", icon: SiDotnet },
  { name: "Flutter", icon: SiFlutter },
  { name: "AWS", icon: FaAws },
  { name: "Azure", icon: FaMicrosoft },
  { name: "Google Cloud", icon: SiGooglecloud },
  { name: "Docker", icon: FaDocker },
  { name: "Kubernetes", icon: SiKubernetes },
  { name: "MongoDB", icon: SiMongodb },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "MySQL", icon: SiMysql },
  { name: "Snowflake", icon: SiSnowflake },
  { name: "Databricks", icon: SiDatabricks },
  { name: "Power BI", icon: FaChartBar },
  { name: "TensorFlow", icon: SiTensorflow },
  { name: "PyTorch", icon: SiPytorch },
  { name: "OpenAI", icon: FaRobot },
  { name: "LangChain", icon: SiLangchain },
];

export function TechMarquee() {
  const row = [...TECH, ...TECH];
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technologies"
          title={<>The <span className="text-brand-blue">modern stack</span> we build with</>}
          subtitle="A best-in-class toolkit, applied with senior engineering rigor."
        />
      </div>

      <div className="relative mt-16 overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent z-10" />
        <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent z-10" />

        <div className="flex w-max animate-marquee gap-4">
          {row.map((t, i) => (
            <div
              key={`${t.name}-${i}`}
              className="shrink-0 rounded-none border border-border bg-white px-6 py-4 text-sm font-semibold text-brand-navy shadow-sm hover:shadow-elegant hover:-translate-y-0.5 transition-all flex items-center gap-2"
            >
              <t.icon className="w-5 h-5 text-brand-blue" />
              {t.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}