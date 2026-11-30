import { cn } from "@/lib/cn";

interface Props {
  eyebrow?: string;
  title: string;
  copy?: string;
  light?: boolean;
  align?: "left" | "center";
}

export function SectionHeader({ eyebrow, title, copy, light, align = "left" }: Props) {
  return (
    <header data-reveal className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}>
      {eyebrow ? (
        <p className={cn("label mb-4", light ? "text-gold" : "text-gold")}>{eyebrow}</p>
      ) : null}
      <h2
        className={cn(
          "font-display text-4xl leading-[1.05] md:text-6xl",
          light ? "text-ivory" : "text-charcoal",
        )}
      >
        {title}
      </h2>
      {copy ? (
        <p className={cn("mt-5 text-sm leading-7 md:text-base", light ? "text-beige/80" : "text-ink/70")}>
          {copy}
        </p>
      ) : null}
    </header>
  );
}
