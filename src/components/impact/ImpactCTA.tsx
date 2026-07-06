"use client";

import Link from "next/link";
import { FadeUp } from "../ScrollAnimations";

export default function ImpactCTA() {
  return (
    <section className="py-20 md:py-36 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-2xl mx-auto text-center">
        <FadeUp delay={0.05}>
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--foreground)] mb-5">
            Widen the impact with us
          </h2>
          <p className="text-lg text-[var(--foreground)]/70 leading-relaxed mb-10">
            Whether you fund programmes, run one, or simply believe good
            health should reach everyone, there is a place for you in this
            work.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="mailto:marketing@alphamd.com?subject=Impact%20Partnership"
              className="inline-flex items-center justify-center px-8 py-3.5 bg-[var(--accent)] hover:bg-[var(--accent-dark)] text-white font-semibold rounded-xl shadow-sm transition-colors active:scale-95 outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--accent)] min-h-[44px] w-full sm:w-auto"
            >
              Partner With Us
            </a>
            <Link
              href="/about"
              className="inline-flex items-center justify-center px-8 py-3.5 bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white font-semibold rounded-xl shadow-sm transition-colors active:scale-95 outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--primary)] min-h-[44px] w-full sm:w-auto"
            >
              Read Our Story
            </Link>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
