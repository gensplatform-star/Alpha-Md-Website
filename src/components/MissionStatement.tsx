"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from "framer-motion";

// ─── Word span — its own component so each can call useTransform safely ───────
function WordSpan({
  word,
  progress,
  start,
  end,
}: {
  word: string;
  progress: MotionValue<number>;
  start: number;
  end: number;
}) {
  const opacity = useTransform(progress, [start, end], [0.15, 1]);
  // Trailing space is a real whitespace character — gives the browser a word-break
  // opportunity so the heading wraps normally across multiple lines.
  return (
    <motion.span style={{ opacity }}>
      {word}{" "}
    </motion.span>
  );
}

// ─── Constants ─────────────────────────────────────────────────────────────────
const MISSION_TEXT =
  "We build technology that returns control to patients, restores focus to clinicians, and makes health data work safely for everyone.";

const WORDS = MISSION_TEXT.split(" ");
const WORD_COUNT = WORDS.length;

// Words begin revealing at 8% scroll progress, all lit at 92%
const RANGE_START = 0.08;
const RANGE_END = 0.92;

export default function MissionStatement() {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  // Track from when section top pins to viewport top → section bottom leaves viewport bottom
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Must be at top level — cannot call useTransform inside JSX
  const labelOpacity = useTransform(scrollYProgress, [0, 0.08], [0, 1]);

  // ── Reduced-motion: plain static section ──────────────────────────────────
  if (prefersReducedMotion) {
    return (
      <section className="py-36 md:py-52 px-4 sm:px-6 lg:px-8 bg-[var(--primary)] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs font-bold tracking-widest text-white/30 uppercase mb-8">
            Our Mission
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium leading-snug">
            {MISSION_TEXT}
          </h2>
        </div>
      </section>
    );
  }

  return (
    // Tall container — scrolling through it drives the word reveal
    <div ref={containerRef} className="relative bg-[var(--primary)] h-[260vh]">
      {/* Sticky frame pins for the entire scroll distance of the container */}
      <div className="sticky top-0 h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 overflow-x-hidden">

        {/* Thin scroll-progress bar at top of the sticky frame */}
        <motion.div
          className="absolute top-0 left-0 right-0 h-[2px] bg-white/25 origin-left"
          style={{ scaleX: scrollYProgress }}
        />

        {/* Ambient radial glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_50%,rgba(255,255,255,0.05),transparent)] pointer-events-none" />

        {/* Content */}
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.p
            className="text-xs font-bold tracking-widest text-white/30 uppercase mb-10"
            style={{ opacity: labelOpacity }}
          >
            Our Mission
          </motion.p>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium leading-snug md:leading-snug text-white select-none">
            {WORDS.map((word, i) => {
              // Each word gets its own slice of the scroll range, with a 2.5× overlap
              // so neighbouring words are mid-reveal simultaneously — feels like a wave
              const step = (RANGE_END - RANGE_START) / WORD_COUNT;
              const start = RANGE_START + i * step;
              const end = Math.min(start + step * 2.5, RANGE_END + 0.04);
              return (
                <WordSpan
                  key={`${word}-${i}`}
                  word={word}
                  progress={scrollYProgress}
                  start={start}
                  end={end}
                />
              );
            })}
          </h2>
        </div>
      </div>
    </div>
  );
}
