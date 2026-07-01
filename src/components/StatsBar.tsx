"use client";

import { useEffect, useRef } from "react";
import { useInView } from "framer-motion";

const STATS = [
  { value: 10000, suffix: "+", label: "Patients Onboarded",    decimals: 0 },
  { value: 500,   suffix: "+", label: "Clinicians on Platform", decimals: 0 },
  { value: 3,     suffix: "",  label: "Global Offices",      decimals: 0 },
  { value: 99.9,  suffix: "%", label: "Data Uptime",         decimals: 1 },
];

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

function Counter({ value, suffix, decimals }: { value: number; suffix: string; decimals: number }) {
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
        const display =
          decimals > 0
            ? current.toFixed(decimals)
            : Math.round(current).toLocaleString();
        spanRef.current.textContent = display + suffix;
      }
      if (progress < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }, [isInView, value, suffix, decimals]);

  // Render real value in static HTML for SEO; animation overwrites on scroll-in
  const formatted = decimals > 0 ? value.toFixed(decimals) : value.toLocaleString();

  return (
    <div ref={containerRef}>
      <span ref={spanRef}>{formatted}{suffix}</span>
    </div>
  );
}

export default function StatsBar() {
  return (
    <section className="py-14 md:py-18 px-4 sm:px-6 lg:px-8 bg-white border-y border-black/5 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_100%_80%_at_50%_50%,rgba(15,76,92,0.04),transparent)]" />
      <div className="max-w-[1200px] mx-auto relative">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-y-2 md:divide-y-0 md:divide-x divide-black/6">
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              className={`text-center px-6 py-6 md:py-0 ${i >= 2 ? "pt-10 md:pt-0" : ""}`}
            >
              <div className="text-4xl md:text-5xl font-extrabold text-[var(--primary)] mb-1 tabular-nums tracking-tight">
                <Counter value={stat.value} suffix={stat.suffix} decimals={stat.decimals} />
              </div>
              <p className="text-sm text-[var(--foreground)]/65 font-medium mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
