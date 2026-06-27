export function Logo({
  className = "h-10 w-auto",
  variant = "full",
}: {
  className?: string;
  variant?: "full" | "mark";
}) {
  return (
    <img
      src="/image.png"
      alt="Logo"
      className={className}
      width={variant === "mark" ? 48 : 200}
      height={48}
      loading="eager"
      decoding="async"
    />
  );
}