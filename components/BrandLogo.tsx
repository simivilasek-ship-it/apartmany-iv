type BrandLogoProps = {
  light?: boolean;
  className?: string;
  size?: "sm" | "md";
  priority?: boolean;
};

export function BrandLogo({
  light = false,
  className = "",
  size = "md",
}: BrandLogoProps) {
  const sizeClass = size === "sm" ? "text-[18px]" : "text-[18px] sm:text-[20px]";
  const colorClass = light ? "text-white" : "text-dark";

  return (
    <span
      className={`inline-flex items-baseline gap-1.5 leading-none whitespace-nowrap ${sizeClass} ${colorClass} ${className}`}
    >
      <span className="font-bold tracking-[0.02em]">I&amp;V</span>
      <span className="font-normal tracking-[0.15em]">APARTMÁNY</span>
    </span>
  );
}
