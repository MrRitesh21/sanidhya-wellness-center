import { motion, useReducedMotion, type Variants } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Restrained ease-out curve used across interactive transitions. */
export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const staggerContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.04 } },
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } },
};

/**
 * Scroll-triggered fade-up wrapper.
 * Respects reduced-motion and avoids hiding above-the-fold or large blocks on initial paint.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 12,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.45, delay: Math.min(delay, 0.25), ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  tone = "dark",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  align?: "center" | "left";
  /** "dark" for light backgrounds, "light" for forest backgrounds */
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className,
      )}
    >
      {eyebrow ? (
        <p
          className={cn(
            "text-xs font-semibold uppercase tracking-[0.22em]",
            tone === "dark" ? "text-gold-deep" : "text-gold",
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={cn(
          "mt-3 font-display text-3xl font-semibold leading-[1.12] tracking-tight text-balance sm:text-4xl lg:text-[2.75rem]",
          tone === "dark" ? "text-forest" : "text-ivory",
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-3.5 text-base leading-relaxed",
            tone === "dark" ? "text-muted-foreground" : "text-ivory/85",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

/** Restrained botanical line-art mark for editorial dividers. */
export function LeafSprig({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 140 70" fill="none" aria-hidden="true" className={className}>
      <path
        d="M4 62 C 34 58, 66 46, 92 26 C 100 20, 110 12, 122 8"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M122 8 C 130 5, 137 4, 138 4 C 136 10, 130 18, 121 20 C 118 20, 116 17, 118 13 C 119 11, 120 9, 122 8 Z"
        fill="currentColor"
        opacity="0.4"
      />
      <path
        d="M30 57 C 38 50, 48 45, 58 44 C 55 52, 47 58, 37 60 C 33 60, 30 59, 30 57 Z"
        fill="currentColor"
        opacity="0.3"
      />
      <path
        d="M60 45 C 66 36, 74 29, 84 27 C 82 36, 75 44, 66 47 C 62 48, 60 47, 60 45 Z"
        fill="currentColor"
        opacity="0.25"
      />
    </svg>
  );
}
