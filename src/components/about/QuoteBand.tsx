"use client";

import { FadeUp } from "../ScrollAnimations";

export default function QuoteBand() {
  return (
    <section className="py-24 md:py-40 px-4 sm:px-6 lg:px-8 bg-[var(--primary)] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_50%,rgba(255,255,255,0.05),transparent)] pointer-events-none" />
      <div className="max-w-4xl mx-auto text-center relative">
        <FadeUp delay={0.05}>
          <blockquote>
            <p className="text-2xl md:text-4xl font-medium leading-snug text-white text-balance">
              &ldquo;From the boardroom to the bedside, our journey has been
              guided by a deep-rooted passion for improving lives.&rdquo;
            </p>
          </blockquote>
          <p className="mt-8 text-sm font-semibold tracking-widest text-teal-200 uppercase">
            Toward a healthier future for all
          </p>
        </FadeUp>
      </div>
    </section>
  );
}
