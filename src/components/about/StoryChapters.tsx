"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { FadeUp } from "../ScrollAnimations";

// A real chronological sequence — the chapters ARE the company's timeline,
// so the numbers carry information, not decoration.
const CHAPTERS = [
  {
    num: "01",
    title: "It started in the field",
    body: "Alpha MD began as advisors — working alongside pharmaceutical companies, biotech firms, and healthcare providers as they navigated regulatory complexity and patient-access challenges. We watched the same problems repeat everywhere we looked, and we saw them from the inside.",
  },
  {
    num: "02",
    title: "The missing piece was data",
    body: "Every challenge we encountered traced back to the same root: information that existed but couldn't be used. So we built research capabilities to uncover the patterns hiding in large datasets — and a data-driven approach became the bedrock of everything we do.",
  },
  {
    num: "03",
    title: "Insight alone changes nothing",
    body: "Patterns on a chart don't help a patient in a waiting room. So we became builders — turning research into technology platforms that put data to work: AMDHA for patients, ARHA for clinicians, and DPDP Verified compliance for our partners.",
  },
];

export default function StoryChapters() {
  const railRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  // The teal line grows down the rail as the reader moves through the story
  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ["start 0.75", "end 0.55"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="py-20 md:py-36 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-3xl mx-auto">
        <FadeUp className="mb-14 md:mb-20" delay={0.05}>
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--foreground)]">
            Three turns that made us who we are
          </h2>
        </FadeUp>

        <div ref={railRef} className="relative">
          {/* Rail — static track plus scroll-driven progress line */}
          <div className="absolute left-[11px] top-2 bottom-2 w-px bg-black/10" aria-hidden="true" />
          {!prefersReducedMotion && (
            <motion.div
              className="absolute left-[11px] top-2 bottom-2 w-px bg-[var(--primary)] origin-top"
              style={{ scaleY: lineScale }}
              aria-hidden="true"
            />
          )}

          <ol className="space-y-16 md:space-y-24">
            {CHAPTERS.map((chapter) => (
              <li key={chapter.num} className="relative pl-12 md:pl-16">
                {/* Node on the rail */}
                <span
                  className="absolute left-0 top-1.5 w-6 h-6 rounded-full bg-white border-2 border-[var(--primary)] flex items-center justify-center"
                  aria-hidden="true"
                >
                  <span className="w-2 h-2 rounded-full bg-[var(--primary)]" />
                </span>

                <FadeUp delay={0.05}>
                  <p className="font-display text-5xl md:text-6xl font-extrabold text-[var(--primary)]/15 leading-none mb-3 select-none" aria-hidden="true">
                    {chapter.num}
                  </p>
                  <h3 className="text-2xl md:text-3xl font-bold text-[var(--foreground)] mb-4">
                    {chapter.title}
                  </h3>
                  <p className="text-lg text-[var(--foreground)]/70 leading-relaxed max-w-[65ch]">
                    {chapter.body}
                  </p>
                </FadeUp>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
