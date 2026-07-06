"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FadeUp } from "../ScrollAnimations";

const STATS = [
  { value: 150000, suffix: "+", label: "Lives impacted through rural health initiatives" },
  { value: 7500, suffix: "+", label: "Children empowered through sports programmes" },
];

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

// Same counter behaviour as the homepage StatsBar: real value in static
// HTML for SEO, animation overwrites it on scroll-in
function Counter({ value, suffix }: { value: number; suffix: string }) {
  const spanRef = useRef<HTMLSpanElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true });
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!isInView || hasAnimated.current) return;
    hasAnimated.current = true;

    const duration = 2000;
    const startTime = performance.now();

    function tick(now: number) {
      const progress = Math.min((now - startTime) / duration, 1);
      const current = easeOutCubic(progress) * value;
      if (spanRef.current) {
        spanRef.current.textContent = Math.round(current).toLocaleString() + suffix;
      }
      if (progress < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }, [isInView, value, suffix]);

  return (
    <div ref={containerRef}>
      <span ref={spanRef}>{value.toLocaleString()}{suffix}</span>
    </div>
  );
}

export default function HeedIndia() {
  return (
    <section className="py-20 md:py-36 px-4 sm:px-6 lg:px-8 bg-[var(--primary)] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_50%,rgba(255,255,255,0.05),transparent)] pointer-events-none" />
      <div className="max-w-[1100px] mx-auto relative grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <FadeUp delay={0.05} className="flex flex-col">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-20 h-20 bg-white rounded-2xl shadow-sm p-2 flex items-center justify-center flex-shrink-0">
              <Image
                src="/heed-india-logo.webp"
                alt="HEED India logo"
                width={64}
                height={64}
                className="w-full h-full object-contain"
              />
            </div>
            <span className="inline-block text-xs font-bold tracking-widest text-teal-200 uppercase bg-white/10 px-3 py-1 rounded-full w-fit">
              Our Non-Profit
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            HEED India: impact where it is needed most
          </h2>
          <p className="text-lg text-white/70 leading-relaxed mb-4">
            HEED India is Alpha MD&apos;s non-profit organisation, addressing
            health disparities in rural and underserved communities through
            sports and healthcare programmes.
          </p>
          <p className="text-lg text-white/70 leading-relaxed mb-10">
            The goal is simple: build resilient communities and improve
            physical wellbeing for the people the system reaches last.
          </p>
          <a
            href="https://heedindia.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-[var(--accent)] hover:bg-[var(--accent-dark)] text-white font-semibold rounded-xl shadow-sm transition-colors active:scale-95 outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-white min-h-[44px] w-fit"
          >
            Visit HEED India
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </FadeUp>

        <div className="flex flex-col gap-8">
          {STATS.map((stat) => (
            <FadeUp key={stat.label} delay={0.1} className="bg-white/10 border border-white/15 rounded-2xl p-8">
              <div className="font-display text-5xl md:text-6xl font-extrabold text-white mb-2 tabular-nums tracking-tight">
                <Counter value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-teal-100/90 font-medium">{stat.label}</p>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
