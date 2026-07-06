"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function ImpactHero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative pt-24 pb-16 md:pt-44 md:pb-28 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Ambient depth, same radial language as the homepage hero */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(15,76,92,0.08),transparent)]" />
      {!prefersReducedMotion && (
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="animate-blob absolute -top-56 -left-40 w-[560px] h-[560px] rounded-full bg-teal-200/20 blur-3xl" />
          <div className="animate-blob animation-delay-2s absolute top-24 -right-40 w-[440px] h-[440px] rounded-full bg-orange-100/25 blur-3xl" />
        </div>
      )}

      <div className="max-w-3xl mx-auto text-center">
        <motion.p
          className="text-xs font-bold tracking-widest text-[var(--primary)] uppercase mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          Our Impact
        </motion.p>
        <motion.h1
          className="text-4xl md:text-5xl lg:text-[3.5rem] font-extrabold text-[var(--foreground)] tracking-tight leading-tight mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          Empowering everyone to live a{" "}
          <span className="text-[var(--primary)]">healthier life</span>.
        </motion.h1>
        <motion.p
          className="text-lg md:text-xl text-[var(--foreground)]/70 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
        >
          Technology is only half of our work. The other half happens in
          villages, playgrounds, and communities where good health has to be
          built from the ground up.
        </motion.p>
      </div>
    </section>
  );
}
