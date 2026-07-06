"use client";

import { useRef } from "react";
import { User, Stethoscope, Building2 } from "lucide-react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { FadeUp, StaggerContainer, StaggerItem } from "./ScrollAnimations";

export default function FinalCTA() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  // Cinematic entrance: section scales from 0.88 → 1 and rises from +60px → 0
  // as it travels from entering the viewport bottom → reaching viewport center
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.88, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [60, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.45], [0, 1]);

  return (
    <motion.section
      ref={sectionRef}
      className="py-20 md:py-44 px-4 sm:px-6 lg:px-8 bg-white"
      style={prefersReducedMotion ? {} : { scale, y, opacity }}
    >
      <div className="max-w-[1200px] mx-auto text-center">
        <FadeUp delay={0.1}>
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--foreground)] mb-8 md:mb-16">
            Join 10,000+ patients and 500+ clinicians already on Alpha MD.
          </h2>
        </FadeUp>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <StaggerItem>
            <div className="flex flex-col items-center p-6 md:p-8 bg-teal-50 rounded-2xl border border-teal-100 h-full">
              <User className="w-10 h-10 text-[var(--primary)] mb-4" />
              <h3 className="text-xl font-bold text-[var(--primary)] mb-6">Patients</h3>
              <a href="mailto:marketing@alphamd.com?subject=AMDHA%20Early%20Access" className="flex w-full items-center justify-center py-3.5 bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white font-semibold rounded-xl transition-colors active:scale-95 outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--primary)] shadow-sm min-h-[44px]">
                Download AMDHA
              </a>
            </div>
          </StaggerItem>

          <StaggerItem>
            <div className="flex flex-col items-center p-6 md:p-8 bg-blue-50 rounded-2xl border border-blue-100 h-full">
              <Stethoscope className="w-10 h-10 text-[var(--primary-dark)] mb-4" />
              <h3 className="text-xl font-bold text-[var(--primary-dark)] mb-6">Clinicians</h3>
              <a href="mailto:marketing@alphamd.com?subject=ARHA%20Consultancy%20Call" className="flex w-full items-center justify-center py-3.5 bg-[var(--foreground)] hover:bg-black text-white font-semibold rounded-xl transition-colors active:scale-95 outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-black shadow-sm min-h-[44px]">
                Book a Consultancy Call
              </a>
            </div>
          </StaggerItem>

          <StaggerItem>
            <div className="flex flex-col items-center p-6 md:p-8 bg-orange-50 rounded-2xl border border-orange-100 h-full">
              <Building2 className="w-10 h-10 text-[var(--accent)] mb-4" />
              <h3 className="text-xl font-bold text-[var(--accent)] mb-6">Industry Partners</h3>
              <a href="mailto:marketing@alphamd.com?subject=Enterprise%20Partnership%20Enquiry" className="flex w-full items-center justify-center py-3.5 bg-[var(--accent)] hover:bg-[var(--accent-dark)] text-white font-semibold rounded-xl transition-colors active:scale-95 outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--accent)] shadow-sm min-h-[44px]">
                Talk to Our Enterprise Team
              </a>
            </div>
          </StaggerItem>
        </StaggerContainer>
      </div>
    </motion.section>
  );
}
