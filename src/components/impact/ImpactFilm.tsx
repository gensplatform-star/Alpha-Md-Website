"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

// Cinematic scroll section: the film starts small inside a dark frame and
// grows to full presence as the reader scrolls, while the opening line
// dissolves away. Same scroll-driven language as the mission statement.
export default function ImpactFilm() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Ranges pin their end value explicitly at progress 1 so nothing snaps
  // back to the initial state while the section un-pins
  const scale = useTransform(scrollYProgress, [0, 0.55, 1], [0.8, 1, 1]);
  const radius = useTransform(scrollYProgress, [0, 0.55, 1], [32, 16, 16]);
  const scrimOpacity = useTransform(scrollYProgress, [0, 0.4, 1], [0.55, 0, 0]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.35, 1], [1, 0, 0]);
  const titleY = useTransform(scrollYProgress, [0, 0.35, 1], [0, -40, -40]);

  // Reduced motion: plain static section, video on user control
  if (prefersReducedMotion) {
    return (
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-[var(--foreground)]">
        <div className="max-w-[1080px] mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-10">
            Care that reaches people, not just systems
          </h2>
          <video
            src="/impact-film.mp4"
            poster="/impact-film-poster.webp"
            controls
            muted
            playsInline
            preload="metadata"
            className="w-full rounded-2xl shadow-2xl"
            aria-label="Film of a doctor caring for an elderly patient"
          />
        </div>
      </section>
    );
  }

  return (
    <div ref={containerRef} className="relative h-[180vh] bg-[var(--foreground)]">
      <div className="sticky top-0 h-dvh flex items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8">
        <motion.div
          className="relative w-full max-w-[1080px] aspect-video overflow-hidden shadow-2xl"
          style={{ scale, borderRadius: radius }}
        >
          <video
            src="/impact-film.mp4"
            poster="/impact-film-poster.webp"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="absolute inset-0 w-full h-full object-cover"
            aria-label="Film of a doctor caring for an elderly patient"
          />
          {/* Scrim keeps the opening line readable, then dissolves */}
          <motion.div
            className="absolute inset-0 bg-[var(--primary)]"
            style={{ opacity: scrimOpacity }}
            aria-hidden="true"
          />
        </motion.div>

        {/* Opening line floats over the film and lifts away on scroll */}
        <motion.h2
          className="absolute z-10 max-w-2xl text-center text-3xl md:text-5xl font-bold text-white px-6 pointer-events-none"
          style={{ opacity: titleOpacity, y: titleY }}
        >
          Care that reaches people, not just systems
        </motion.h2>
      </div>
    </div>
  );
}
