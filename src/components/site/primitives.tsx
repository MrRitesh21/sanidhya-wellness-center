import { useEffect, useRef, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "motion/react";
import { cn } from "@/lib/utils";

/** Restrained exponential deceleration ease-out curve. */
export const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const staggerContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.04 } },
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.52, ease: EASE } },
};

/**
 * Scroll-triggered fade-up wrapper for below-the-fold sections and content blocks.
 * Respects reduced-motion and avoids hiding above-the-fold LCP content.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 14,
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
      viewport={{ once: true, amount: 0.06 }}
      transition={{ duration: 0.55, delay: Math.min(delay, 0.25), ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/**
 * GPU-composited scroll parallax frame for editorial photographs.
 * Keeps outer container aspect-locked (CLS 0) and overscans inner image slightly
 * so vertical scroll translation never exposes empty container edges.
 */
export function ParallaxFrame({
  children,
  className,
  range = 24,
  scale = 1.09,
}: {
  children: ReactNode;
  className?: string;
  range?: number;
  scale?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [-range, range]);

  return (
    <div ref={ref} className={cn("overflow-hidden", className)}>
      {prefersReduced ? (
        <div>{children}</div>
      ) : (
        <motion.div style={{ y, scale }} className="will-change-transform">
          {children}
        </motion.div>
      )}
    </div>
  );
}

/**
 * Full-bleed GPU parallax backdrop layer inside section containers (`position: relative; overflow: hidden`).
 */
export function ParallaxBackdrop({
  children,
  className,
  range = 32,
}: {
  children: ReactNode;
  className?: string;
  range?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [-range, range]);

  return (
    <div ref={ref} aria-hidden="true" className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {prefersReduced ? (
        <div className="h-full w-full">{children}</div>
      ) : (
        <motion.div style={{ y, scale: 1.12 }} className="h-full w-full will-change-transform">
          {children}
        </motion.div>
      )}
    </div>
  );
}

/**
 * Subtle top reading-progress bar synchronized with native scroll position.
 */
export function ScrollProgressBar() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed left-0 right-0 top-0 z-[75] h-[2px] origin-left bg-gold/90"
    />
  );
}

/**
 * Smooth client-side route entrance transition.
 * Leaves initial SSR hydration completely visible (opacity 1) so LCP stays zero-delay.
 */
export function PageTransition({
  routeKey,
  children,
}: {
  routeKey: string;
  children: ReactNode;
}) {
  const prefersReduced = useReducedMotion();
  const hasHydratedRef = useRef(false);

  useEffect(() => {
    hasHydratedRef.current = true;
  }, []);

  if (prefersReduced || !hasHydratedRef.current) {
    return <>{children}</>;
  }

  return (
    <motion.div
      key={routeKey}
      initial={{ opacity: 0.94, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: EASE }}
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
