"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion, Variants } from "framer-motion";

/* ─────────────────────────────────────────
   Premium easing — used across all variants
   Fast-out, slow-in with gentle overshoot
───────────────────────────────────────── */
const EASE_PREMIUM = [0.16, 1, 0.3, 1] as const;
const EASE_SMOOTH = [0.22, 1, 0.36, 1] as const;

/* ─────────────────────────────────────────
   FadeUp: fade + vertical slide for content
───────────────────────────────────────── */
interface FadeUpProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  distance?: number;
  once?: boolean;
}

export function FadeUp({
  children,
  className,
  delay = 0,
  duration = 0.7,
  distance = 32,
  once = true,
}: FadeUpProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isInView = useInView(ref, { once, margin: "-100px 0px" });

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: distance }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: distance }}
      transition={{ duration, delay, ease: EASE_PREMIUM }}
    >
      {children}
    </motion.div>
  );
}

/* ─────────────────────────────────────────
   StaggerContainer + StaggerItem
───────────────────────────────────────── */
const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.14, delayChildren: 0.05 },
  },
};

const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: EASE_PREMIUM },
  },
};

export function StaggerContainer({
  children,
  className,
  once = true,
}: {
  children: React.ReactNode;
  className?: string;
  once?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isInView = useInView(ref, { once, margin: "-100px 0px" });

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      variants={staggerContainerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div className={className} variants={staggerItemVariants}>
      {children}
    </motion.div>
  );
}

/* ─────────────────────────────────────────
   SectionReveal: section-level animations
   Each section gets a distinct entrance
───────────────────────────────────────── */
type SectionVariant =
  | "fadeUp"      // gentle rise — default
  | "fadeIn"      // pure opacity (flat sections)
  | "slideLeft"   // slides in from the left
  | "slideRight"  // slides in from the right
  | "scaleUp"     // scales from 0.95 → 1 (CTA sections)
  | "clipReveal"; // clip-path wipe (impact sections)

const sectionVariants: Record<SectionVariant, Variants> = {
  fadeUp: {
    hidden: { opacity: 0, y: 56 },
    visible: {
      opacity: 1, y: 0,
      transition: { duration: 0.85, ease: EASE_PREMIUM },
    },
  },
  fadeIn: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  },
  slideLeft: {
    hidden: { opacity: 0, x: -64 },
    visible: {
      opacity: 1, x: 0,
      transition: { duration: 0.8, ease: EASE_PREMIUM },
    },
  },
  slideRight: {
    hidden: { opacity: 0, x: 64 },
    visible: {
      opacity: 1, x: 0,
      transition: { duration: 0.8, ease: EASE_PREMIUM },
    },
  },
  scaleUp: {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1, scale: 1,
      transition: { duration: 0.75, ease: EASE_SMOOTH },
    },
  },
  clipReveal: {
    hidden: { opacity: 0, clipPath: "inset(14% 0% 0% 0%)" },
    visible: {
      opacity: 1,
      clipPath: "inset(0% 0% 0% 0%)",
      transition: { duration: 0.9, ease: EASE_PREMIUM },
    },
  },
};

interface SectionRevealProps {
  children: React.ReactNode;
  variant?: SectionVariant;
  className?: string;
  delay?: number;
  once?: boolean;
  as?: "section" | "div" | "article";
}

export function SectionReveal({
  children,
  variant = "fadeUp",
  className,
  delay = 0,
  once = true,
  as = "section",
}: SectionRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isInView = useInView(ref, { once, margin: "-120px 0px" });

  const variants = sectionVariants[variant];

  if (prefersReducedMotion) {
    const Tag = as as "section" | "div" | "article";
    return <Tag className={className}>{children}</Tag>;
  }

  const MotionTag = motion[as as keyof typeof motion] as typeof motion.section;

  return (
    <MotionTag
      ref={ref as React.RefObject<HTMLElement>}
      className={className}
      variants={variants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      style={delay ? { transitionDelay: `${delay}s` } : undefined}
    >
      {children}
    </MotionTag>
  );
}
