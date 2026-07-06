"use client";

import { FadeUp } from "../ScrollAnimations";

export default function AboutCTA() {
  return (
    <section className="py-20 md:py-36 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-2xl mx-auto text-center">
        <FadeUp delay={0.05}>
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--foreground)] mb-5">
            Be part of the story
          </h2>
          <p className="text-lg text-[var(--foreground)]/70 leading-relaxed mb-10">
            The next chapters are being written now — by the people who join
            us and the partners who build with us.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://alphamd.com/careers/"
              className="inline-flex items-center justify-center px-8 py-3.5 bg-[var(--accent)] hover:bg-[var(--accent-dark)] text-white font-semibold rounded-xl shadow-sm transition-colors active:scale-95 outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--accent)] min-h-[44px] w-full sm:w-auto"
            >
              View Open Roles
            </a>
            <a
              href="mailto:marketing@alphamd.com?subject=Partnership%20Enquiry"
              className="inline-flex items-center justify-center px-8 py-3.5 bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white font-semibold rounded-xl shadow-sm transition-colors active:scale-95 outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--primary)] min-h-[44px] w-full sm:w-auto"
            >
              Partner With Us
            </a>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
