"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { StaggerContainer, StaggerItem } from "./ScrollAnimations";
import { User, Stethoscope, Building2 } from "lucide-react";

const AUDIENCES = [
  {
    id: "patients",
    title: "I'm a Patient",
    description: "AMDHA gives you one secure place for your health records, appointments, and care history — no more navigating separate systems.",
    cta: "See How AMDHA Works",
    icon: User,
    iconBg: "bg-teal-50",
    iconColor: "text-[var(--primary)]",
    border: "border-black/5 hover:border-teal-200",
    accentLine: "bg-teal-400",
    glowShadow: "0 24px 64px rgba(15, 76, 92, 0.18)",
  },
  {
    id: "clinicians",
    title: "I'm a Clinician",
    description: "ARHA cuts your administrative load so you spend more time on patient care and less on paperwork.",
    cta: "See How ARHA Works",
    icon: Stethoscope,
    iconBg: "bg-blue-50",
    iconColor: "text-[var(--primary-dark)]",
    border: "border-black/5 hover:border-blue-200",
    accentLine: "bg-blue-400",
    glowShadow: "0 24px 64px rgba(59, 130, 246, 0.16)",
  },
  {
    id: "partners",
    title: "I'm an Industry Partner",
    description: "DPDP Verified compliance and secure data access, purpose-built for pharma, hospitals, and biotech.",
    cta: "Talk to Our Enterprise Team",
    icon: Building2,
    iconBg: "bg-orange-50",
    iconColor: "text-[var(--accent)]",
    border: "border-black/5 hover:border-orange-200",
    accentLine: "bg-orange-400",
    glowShadow: "0 24px 64px rgba(227, 100, 20, 0.16)",
  },
];

export default function HeroSegmentation() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  // Parallax exit: track from when hero top hits viewport top → hero bottom hits viewport top
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Content drifts upward and fades as hero scrolls away
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  // Blobs move at 0.35× speed — slower = more perceived depth
  const blobY = useTransform(scrollYProgress, [0, 1], [0, -38]);

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      element.style.transition = "box-shadow 0.5s ease";
      element.style.boxShadow = "0 0 0 3px rgba(15, 76, 92, 0.3)";
      setTimeout(() => { element.style.boxShadow = ""; }, 1600);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative pt-28 pb-16 md:pt-56 md:pb-40 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Blobs — move at slower parallax speed to create depth layers */}
      {!prefersReducedMotion && (
        <motion.div
          className="absolute inset-0 -z-10 overflow-hidden"
          style={{ y: blobY }}
        >
          <div className="animate-blob absolute -top-56 -left-40 w-[640px] h-[640px] rounded-full bg-teal-200/25 blur-3xl" />
          <div className="animate-blob animation-delay-2s absolute -top-32 -right-32 w-[520px] h-[520px] rounded-full bg-sky-200/20 blur-3xl" />
          <div className="animate-blob animation-delay-4s absolute bottom-0 left-1/3 w-[420px] h-[420px] rounded-full bg-teal-100/30 blur-3xl" />
        </motion.div>
      )}

      {/* Radial gradient — static, no parallax */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(15,76,92,0.08),transparent)]" />

      {/* All page content — moves faster than blobs on scroll-out */}
      <motion.div
        className="max-w-[1200px] mx-auto"
        style={prefersReducedMotion ? {} : { y: contentY, opacity: contentOpacity }}
      >
        {/* Headline */}
        <div className="text-center max-w-3xl mx-auto mb-8 md:mb-16">
          <motion.h1
            className="text-4xl md:text-5xl lg:text-[3.75rem] font-extrabold text-[var(--foreground)] tracking-tight leading-tight mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            Healthcare technology{" "}
            <span className="text-[var(--primary)]">built around patients</span>,
            designed for clinicians, and trusted by partners.
          </motion.h1>
          <motion.p
            className="text-lg md:text-xl text-[var(--foreground)]/70 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            Select your role to see what Alpha MD does for you.
          </motion.p>
        </div>

        {/* Audience Cards */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-7">
          {AUDIENCES.map((audience) => {
            const Icon = audience.icon;
            return (
              <StaggerItem key={audience.id}>
                <motion.a
                  href={`#${audience.id}`}
                  onClick={(e) => handleScroll(e, audience.id)}
                  className={`group relative flex flex-col items-center text-center p-5 sm:p-8 bg-white rounded-2xl border ${audience.border} shadow-sm transition-shadow duration-300 outline-none focus-visible:ring-4 focus-visible:ring-[var(--primary)]/40 cursor-pointer h-full`}
                  whileHover={prefersReducedMotion ? {} : {
                    scale: 1.025,
                    y: -6,
                    boxShadow: audience.glowShadow,
                  }}
                  whileTap={prefersReducedMotion ? {} : { scale: 0.97 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className={`absolute top-0 left-8 right-8 h-0.5 ${audience.accentLine} rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                  <div className={`w-16 h-16 rounded-2xl ${audience.iconBg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`w-8 h-8 ${audience.iconColor}`} />
                  </div>
                  <h2 className="text-xl font-bold text-[var(--foreground)] mb-3">
                    {audience.title}
                  </h2>
                  <p className="text-[var(--foreground)]/70 leading-relaxed text-sm mb-6">
                    {audience.description}
                  </p>
                  <div className="mt-auto flex items-center text-sm font-semibold text-[var(--primary)] group-hover:text-[var(--accent)] transition-colors">
                    {audience.cta}
                    <svg className="w-4 h-4 ml-2 group-hover:translate-x-1.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </motion.a>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </motion.div>
    </section>
  );
}
