import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "outline-light" | "outline-dark" | "text";

const styles: Record<Variant, string> = {
  primary: "bg-red-600 text-white hover:bg-red-700 border-2 border-red-600 hover:border-red-700 shadow-[0_12px_32px_-12px_rgba(231,53,59,0.75)]",
  "outline-light": "bg-white/5 backdrop-blur-sm border-2 border-white/70 text-white hover:bg-white hover:text-midnight",
  "outline-dark": "border-2 border-white/80 text-white hover:bg-white hover:text-midnight",
  text: "text-current underline decoration-2 underline-offset-4 decoration-red hover:decoration-gold px-0!",
};

interface Props {
  href: string;
  children: ReactNode;
  variant?: Variant;
  /** Marks links that leave the MOSAC site, e.g. the thinkIT championship platform. */
  external?: { siteName: string };
  className?: string;
}

export function ButtonLink({ href, children, variant = "primary", external, className = "" }: Props) {
  const base =
    "group/btn inline-flex min-h-12 items-center justify-center gap-2.5 py-3 text-[0.875rem] font-bold uppercase tracking-[0.08em] [font-stretch:112%] transition-[background-color,color,border-color,transform] duration-200 active:scale-[0.98]";
  const cls = `${base} ${variant === "text" ? "" : "btn-race"} ${styles[variant]} ${className}`;

  if (external) {
    return (
      <a href={href} className={cls} rel="noopener">
        {children}
        <span aria-hidden="true">↗</span>
        <span className="sr-only">(on the {external.siteName} website)</span>
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
      {variant !== "text" && (
        <span aria-hidden="true" className="transition-transform duration-200 group-hover/btn:translate-x-1">
          →
        </span>
      )}
    </Link>
  );
}
