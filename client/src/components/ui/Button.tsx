import { cn } from "@/lib/cn";
import type { ButtonHTMLAttributes } from "react";

type Variant = "gold" | "ivory" | "ghost" | "wine";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

const styles: Record<Variant, string> = {
  gold: "bg-gold text-charcoal hover:bg-[#d4b67e]",
  ivory: "border border-gold/70 bg-transparent text-ivory hover:bg-ivory hover:text-charcoal",
  ghost: "border border-charcoal/20 bg-transparent text-charcoal hover:border-gold hover:text-burgundy",
  wine: "bg-burgundy text-ivory hover:bg-wine",
};

export function Button({ className, variant = "gold", children, ...props }: Props) {
  return (
    <button
      className={cn(
        "inline-flex cursor-pointer items-center justify-center gap-2 px-7 py-3 text-[0.68rem] font-medium tracking-[0.28em] uppercase transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-50",
        styles[variant],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
