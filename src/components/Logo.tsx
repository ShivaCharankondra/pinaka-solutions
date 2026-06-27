import logoAsset from "@/assets/pinaka-logo.png.asset.json";

export function Logo({
  className = "h-10 w-auto",
  variant = "full",
}: {
  className?: string;
  variant?: "full" | "mark";
}) {
  return (
    <img
      src={logoAsset.url}
      alt="Pinaka Solutions — Connecting Talent With Opportunity"
      className={className}
      width={variant === "mark" ? 48 : 200}
      height={48}
      loading="eager"
      decoding="async"
    />
  );
}