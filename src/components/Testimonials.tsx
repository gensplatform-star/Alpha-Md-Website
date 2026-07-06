"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { FadeUp } from "./ScrollAnimations";

const TESTIMONIALS = [
  {
    quote: "AMDHA finally gave me one place where all my test results, prescriptions, and doctor notes live together. I stopped missing follow-ups the moment I started using it.",
    name: "Priya R.",
    role: "Patient, Mumbai",
    initials: "PR",
    gradient: "from-teal-400 to-teal-600",
    startY: 48,   // enters from further below — left card is "furthest"
  },
  {
    quote: "The ARHA integration dramatically cut the time my team spent on data entry. We use those hours on patients now — which is exactly where they belong.",
    name: "Dr. James O.",
    role: "General Practitioner, London",
    initials: "JO",
    gradient: "from-blue-400 to-blue-600",
    startY: 24,   // center card — closest to viewer
  },
  {
    quote: "Having DPDP Verified status gave our compliance team confidence before our first data partnership. It is a credential that actually means something.",
    name: "Sarah K.",
    role: "Head of Data Partnerships, Atlanta",
    initials: "SK",
    gradient: "from-orange-400 to-orange-600",
    startY: 64,   // right card — deepest
  },
];

function StarRating() {
  return (
    <div className="flex gap-0.5 mb-5" aria-label="5 out of 5 stars">
      {[...Array(5)].map((_, i) => (
        <svg key={i} className="w-4 h-4 fill-amber-400 text-amber-400" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

// ─── TestimonialCard — independent useScroll per card for depth cascade ────────
function TestimonialCard({ t }: { t: (typeof TESTIMONIALS)[0] }) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center 80%"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [t.startY, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [0, 1]);

  return (
    <motion.div
      ref={ref}
      style={prefersReducedMotion ? {} : { y, opacity }}
      className="flex flex-col bg-white rounded-2xl p-8 border border-black/5 shadow-sm hover:shadow-lg transition-shadow duration-300 h-full"
    >
      <StarRating />
      <div className="text-4xl text-[var(--primary)]/12 font-serif leading-none mb-3 select-none">&ldquo;</div>
      <p className="text-[var(--foreground)]/75 leading-relaxed mb-8 flex-grow">
        {t.quote}
      </p>
      <div className="flex items-center gap-3 mt-auto pt-6 border-t border-black/5">
        <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.gradient} flex items-center justify-center text-xs font-bold text-white flex-shrink-0 shadow-sm`}>
          {t.initials}
        </div>
        <div>
          <p className="font-semibold text-[var(--foreground)] text-sm">{t.name}</p>
          <p className="text-xs text-[var(--foreground)]/65">{t.role}</p>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Section ───────────────────────────────────────────────────────────────────
export default function Testimonials() {
  return (
    <section className="py-20 md:py-44 px-4 sm:px-6 lg:px-8 bg-[var(--background)]">
      <div className="max-w-[1200px] mx-auto">
        <FadeUp className="text-center mb-12 md:mb-20" delay={0.1}>
          <p className="text-xs font-bold tracking-widest text-[var(--foreground)]/60 uppercase mb-3">
            In Their Words
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--foreground)]">
            Heard from patients, clinicians, and partners
          </h2>
        </FadeUp>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-9">
          {TESTIMONIALS.map((t) => (
            <TestimonialCard key={t.name} t={t} />
          ))}
        </div>
      </div>
    </section>
  );
}
