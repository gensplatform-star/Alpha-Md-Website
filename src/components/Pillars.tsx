"use client";

import { useRef } from "react";
import Link from "next/link";
import { HeartPulse, ShieldCheck, BarChart3, ArrowRight, type LucideIcon } from "lucide-react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { FadeUp } from "./ScrollAnimations";

const PILLARS = [
  {
    title: "AMDHA",
    subtitle: "Patient Product",
    description: "Your personal health record, always with you. AMDHA puts your appointments, vitals, and care history in one secure, accessible app.",
    icon: HeartPulse,
    iconColor: "text-[var(--primary)]",
    iconBg: "bg-teal-50",
    link: "#",
    cta: "Explore AMDHA",
  },
  {
    title: "ARHA",
    subtitle: "Clinician Product",
    description: "Reduce admin by connecting to your existing systems. ARHA integrates with your clinic workflows to surface what you need, when you need it.",
    icon: BarChart3,
    iconColor: "text-[var(--primary-dark)]",
    iconBg: "bg-blue-50",
    link: "#",
    cta: "Explore ARHA",
  },
  {
    title: "DPDP Verified",
    subtitle: "Compliance Service",
    description: "Data compliance you can evidence, not just claim. Our DPDP Verified service gives healthcare organizations a framework that holds up to scrutiny.",
    icon: ShieldCheck,
    iconColor: "text-[var(--accent)]",
    iconBg: "bg-orange-50",
    link: "#",
    cta: "Learn About Compliance",
  },
];

// Depth offsets stagger the cards as if at different z-distances
// Card 0: furthest below (+56px), Card 1: middle (+32px), Card 2: slightly more (+72px)
const DEPTH_STARTS = [56, 32, 72];

// ─── PillarCard — its own useScroll so each card is independently scroll-driven ─
function PillarCard({
  pillar,
  startY,
}: {
  pillar: (typeof PILLARS)[0];
  startY: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const Icon = pillar.icon as LucideIcon;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center 80%"],
  });

  // Card rises from its depth offset as it enters the viewport
  const y = useTransform(scrollYProgress, [0, 1], [startY, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.55], [0, 1]);

  return (
    <motion.div
      ref={ref}
      style={prefersReducedMotion ? {} : { y, opacity }}
      className="flex flex-col bg-[var(--background)] rounded-2xl p-6 md:p-8 border border-black/5 shadow-sm hover:shadow-lg transition-shadow duration-300 h-full"
    >
      <div className={`w-12 h-12 rounded-xl ${pillar.iconBg} flex items-center justify-center mb-5`}>
        <Icon className={`w-6 h-6 ${pillar.iconColor}`} />
      </div>
      <p className="text-xs font-bold tracking-widest text-[var(--foreground)]/60 uppercase mb-1">
        {pillar.subtitle}
      </p>
      <h3 className="text-2xl font-bold text-[var(--foreground)] mb-3">
        {pillar.title}
      </h3>
      <p className="text-[var(--foreground)]/70 mb-8 leading-relaxed flex-grow">
        {pillar.description}
      </p>
      <Link
        href={pillar.link}
        className="inline-flex items-center text-sm font-semibold text-[var(--accent)] hover:text-[var(--accent-dark)] transition-colors group outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-md w-fit"
      >
        {pillar.cta}
        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
      </Link>
    </motion.div>
  );
}

// ─── Section ───────────────────────────────────────────────────────────────────
export default function Pillars() {
  return (
    <section className="py-20 md:py-44 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-[1200px] mx-auto">
        <FadeUp className="text-center mb-12 md:mb-20" delay={0.1}>
          <p className="text-xs font-bold tracking-widest text-[var(--foreground)]/40 uppercase mb-3">
            What We Offer
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--foreground)]">
            Products and services built for healthcare
          </h2>
        </FadeUp>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {PILLARS.map((pillar, i) => (
            <PillarCard key={pillar.title} pillar={pillar} startY={DEPTH_STARTS[i]} />
          ))}
        </div>
      </div>
    </section>
  );
}
