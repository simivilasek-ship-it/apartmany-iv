import { Reveal } from "@/components/Reveal";

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  children,
  className = "",
  align = "center",
  titleAs = "h2",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
  className?: string;
  /** "left" = editorial header; "center" = legacy default. */
  align?: "left" | "center";
  titleAs?: "h1" | "h2";
}) {
  const isLeft = align === "left";
  const TitleTag = titleAs;

  return (
    <Reveal className={`mb-8 md:mb-12 ${isLeft ? "text-left" : "text-center"} ${className}`}>
      {eyebrow ? (
        <p className="mb-3 block text-xs font-semibold tracking-[0.08em] text-soft uppercase">{eyebrow}</p>
      ) : null}
      <TitleTag className="mb-3 text-[clamp(2rem,4vw,2.875rem)] font-semibold tracking-[-0.03em] text-balance">{title}</TitleTag>
      {subtitle ? (
        <p className={`max-w-[600px] text-base leading-[1.65] md:text-[17px] text-pretty text-mid ${isLeft ? "" : "mx-auto"}`}>
          {subtitle}
        </p>
      ) : null}
      {children}
    </Reveal>
  );
}
