"use client";

import { useRef } from "react";
import Image from "next/image";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { SectionReveal, FadeUp } from "./ScrollAnimations";

// ─── Parallax image ────────────────────────────────────────────────────────────
// Oversizes the image by ±12% so the parallax y travel never exposes white edges.
// The outer div clips everything; the inner motion.div shifts on scroll.
function ParallaxImage({
  src,
  alt,
  sizes,
  className = "",
}: {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ["start end", "end start"],
  });

  // Image travels 24% of its own height across the full element scroll range
  const y = useTransform(scrollYProgress, [0, 1], ["12%", "-12%"]);

  return (
    <div
      ref={wrapRef}
      className={`relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl ${className}`}
    >
      <motion.div
        style={{
          position: "absolute",
          top: "-12%",
          left: 0,
          right: 0,
          bottom: "-12%",
          y: prefersReducedMotion ? 0 : y,
        }}
      >
        <Image src={src} alt={alt} fill className="object-cover" sizes={sizes} />
      </motion.div>
    </div>
  );
}

// ─── Component ─────────────────────────────────────────────────────────────────
export default function AudienceBenefits() {
  return (
    <div className="flex flex-col">

      {/* Patients — slides in from the LEFT */}
      <SectionReveal
        variant="slideLeft"
        as="section"
        className="py-20 md:py-44 px-4 sm:px-6 lg:px-8 bg-teal-50/50"
      >
        <div id="patients" className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center scroll-mt-24">
          <FadeUp delay={0.1} className="flex flex-col">
            <span className="inline-block text-xs font-bold tracking-widest text-[var(--primary)] uppercase mb-4 bg-teal-100 px-3 py-1 rounded-full w-fit">
              For Patients
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--foreground)] mb-6">
              Your Health Records, All in One Place
            </h2>
            <p className="text-lg text-[var(--foreground)]/70 mb-8 leading-relaxed">
              AMDHA brings your health records, appointments, and care insights together in one secure place — no more hunting across different systems.
            </p>
            <ul className="space-y-4 mb-10">
              {[
                "Access your comprehensive health records in one secure place.",
                "Get personalized care insights tailored to your health history.",
                "Connect easily with verified healthcare professionals.",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[var(--primary)] mt-0.5 flex-shrink-0" />
                  <span className="text-[var(--foreground)]/80">{item}</span>
                </li>
              ))}
            </ul>
            <a href="mailto:marketing@alphamd.com?subject=AMDHA%20Early%20Access" className="inline-flex items-center px-8 py-3.5 bg-[var(--accent)] hover:bg-[var(--accent-dark)] text-white font-semibold rounded-xl shadow-sm transition-colors active:scale-95 outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--accent)] min-h-[44px] w-fit">
              Download AMDHA
            </a>
          </FadeUp>

          <ParallaxImage
            src="/patient_app_ui.webp"
            alt="AMDHA patient health app showing health records dashboard, vital stats, and upcoming appointments"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
      </SectionReveal>

      {/* Clinicians — slides in from the RIGHT */}
      <SectionReveal
        variant="slideRight"
        as="section"
        className="py-20 md:py-44 px-4 sm:px-6 lg:px-8 bg-white"
      >
        <div id="clinicians" className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center scroll-mt-24">
          <ParallaxImage
            src="/clinical_dashboard_ui.webp"
            alt="ARHA clinical workflow dashboard showing patient queue, appointment status, and analytics"
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="order-2 lg:order-1"
          />
          <FadeUp delay={0.1} className="order-1 lg:order-2 flex flex-col">
            <span className="inline-block text-xs font-bold tracking-widest text-[var(--primary-dark)] uppercase mb-4 bg-blue-100 px-3 py-1 rounded-full w-fit">
              For Clinicians
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--foreground)] mb-6">
              Less Admin. More Patient Time.
            </h2>
            <p className="text-lg text-[var(--foreground)]/70 mb-8 leading-relaxed">
              ARHA connects to your existing systems to cut administrative load, giving you more time with patients and a clearer view across your practice.
            </p>
            <ul className="space-y-4 mb-10">
              {[
                "Reduce data entry duplication with ARHA integration.",
                "Access real-time patient analytics securely.",
                "Track practice performance with real-time clinical dashboards.",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[var(--primary)] mt-0.5 flex-shrink-0" />
                  <span className="text-[var(--foreground)]/80">{item}</span>
                </li>
              ))}
            </ul>
            <a href="mailto:marketing@alphamd.com?subject=ARHA%20Consultancy%20Call" className="inline-flex items-center px-8 py-3.5 bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white font-semibold rounded-xl shadow-sm transition-colors active:scale-95 outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--primary)] min-h-[44px] w-fit">
              Book a Consultancy Call
            </a>
          </FadeUp>
        </div>
      </SectionReveal>

      {/* Industry Partners — scaleUp (impactful, enterprise feel) */}
      <SectionReveal
        variant="scaleUp"
        as="section"
        className="py-20 md:py-44 px-4 sm:px-6 lg:px-8 bg-[var(--primary)]"
      >
        <div id="partners" className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center scroll-mt-24">
          <FadeUp delay={0.1} className="flex flex-col">
            <span className="inline-block text-xs font-bold tracking-widest text-teal-200 uppercase mb-4 bg-white/10 px-3 py-1 rounded-full w-fit">
              For Industry Partners
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Purpose-Built for Healthcare Partners
            </h2>
            <p className="text-lg text-white/70 mb-8 leading-relaxed">
              Access DPDP-compliant, anonymized health data and specialized solutions designed for pharma, hospitals, and biotech.
            </p>
            <ul className="space-y-4 mb-6">
              {[
                "Ensure data security with DPDP Verified compliance.",
                "Access robust clinical data networks for research.",
                "Collaborate on customized healthcare technology solutions.",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-teal-300 mt-0.5 flex-shrink-0" />
                  <span className="text-white/80">{item}</span>
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-3 mb-10 bg-white/10 border border-white/20 rounded-xl px-4 py-3 w-fit">
              <ShieldCheck className="w-5 h-5 text-teal-300 flex-shrink-0" />
              <span className="text-sm font-semibold text-white">DPDP Verified</span>
              <span className="text-xs text-teal-200 bg-teal-800/40 px-2 py-0.5 rounded-full">Data Protection Compliant</span>
            </div>
            <a href="mailto:marketing@alphamd.com?subject=Enterprise%20Partnership%20Enquiry" className="inline-flex items-center px-8 py-3.5 bg-[var(--accent)] hover:bg-[var(--accent-dark)] text-white font-semibold rounded-xl shadow-sm transition-colors active:scale-95 outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-white min-h-[44px] w-fit">
              Talk to Our Enterprise Team
            </a>
          </FadeUp>

          <ParallaxImage
            src="/enterprise_architecture_ui.webp"
            alt="Enterprise data architecture diagram showing DPDP compliant data pipeline with encryption and analytics layers"
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="shadow-2xl"
          />
        </div>
      </SectionReveal>
    </div>
  );
}
