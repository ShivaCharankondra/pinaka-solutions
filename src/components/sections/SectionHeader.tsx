import { Reveal } from "../Reveal";

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "center",
  invert = false,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: string;
  align?: "center" | "left";
  invert?: boolean;
}) {
  return (
    <div className={["max-w-3xl", align === "center" ? "mx-auto text-center" : ""].join(" ")}>
      {eyebrow && (
        <Reveal>
          <div className={["inline-flex items-center gap-2 rounded-none px-3 py-1 text-xs font-semibold tracking-widest uppercase",
            invert ? "bg-white/10 text-brand-accent border border-white/15" : "bg-brand-blue/8 text-brand-blue border border-brand-blue/15"
          ].join(" ")}>
            <span className="inline-block h-1.5 w-1.5 rounded-none bg-brand-green" />
            {eyebrow}
          </div>
        </Reveal>
      )}
      <Reveal delay={0.05}>
        <h2 className={["mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight",
          invert ? "text-white" : "text-brand-navy"
        ].join(" ")}>
          {title}
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={0.1}>
          <p className={["mt-5 text-base sm:text-lg leading-relaxed",
            invert ? "text-white/70" : "text-muted-foreground"
          ].join(" ")}>
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  );
}