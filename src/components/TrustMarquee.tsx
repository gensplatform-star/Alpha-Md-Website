"use client";

import { useReducedMotion } from "framer-motion";
import { Sparkles } from "./ui/sparkles";
import { InfiniteSlider } from "./ui/infinite-slider";
import { ProgressiveBlur } from "./ui/progressive-blur";
import { FadeUp } from "./ScrollAnimations";

const PARTNERS = [
  "PharmaCo",
  "HealthNet",
  "BioResearch",
  "MedGroup",
  "ClinTech",
  "RxPartner",
  "GlobalMed",
  "DataHealth",
];

function PartnerCard({ name }: { name: string }) {
  return (
    <div className="w-44 h-14 bg-white rounded-xl border border-black/8 flex items-center justify-center shadow-sm flex-shrink-0">
      <span className="text-[var(--foreground)]/30 font-bold text-xs tracking-widest uppercase select-none">
        {name}
      </span>
    </div>
  );
}

export default function TrustMarquee() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="pt-24 md:pt-32 bg-[var(--background)] border-t border-black/5 overflow-hidden">
      {/* Label */}
      <FadeUp className="text-center mb-12 px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-bold tracking-widest text-[var(--foreground)]/40 uppercase">
          Trusted by leading pharmaceutical and healthcare organizations
        </p>
      </FadeUp>

      {/* Infinite logo slider with progressive blur edges */}
      <div className="relative h-[72px]">
        <InfiniteSlider
          className="flex h-full w-full items-center"
          duration={36}
          gap={20}
        >
          {PARTNERS.map((name) => (
            <PartnerCard key={name} name={name} />
          ))}
        </InfiniteSlider>

        <ProgressiveBlur
          className="pointer-events-none absolute top-0 left-0 h-full w-[180px]"
          direction="left"
          blurIntensity={0.5}
        />
        <ProgressiveBlur
          className="pointer-events-none absolute top-0 right-0 h-full w-[180px]"
          direction="right"
          blurIntensity={0.5}
        />
      </div>

      {/* Sparkles bowl — teal atmosphere rising from the horizon */}
      <div className="relative mt-10 h-64 w-full overflow-hidden [mask-image:radial-gradient(50%_50%,white,transparent)]">
        {/* Radial teal glow at bottom centre */}
        <div className="absolute inset-0 before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_bottom_center,#0F4C5C,transparent_70%)] before:opacity-30" />

        {/* Curved white ellipse — the "horizon" floor of the bowl */}
        <div className="absolute -left-1/2 top-[52%] aspect-[1/0.7] z-10 w-[200%] rounded-[100%] border-t border-[#0F4C5C]/12 bg-[var(--background)]" />

        {/* Teal sparkles above the horizon — respects prefers-reduced-motion */}
        {!prefersReducedMotion && (
          <Sparkles
            density={700}
            speed={0.7}
            opacity={0.55}
            size={1.1}
            color="#0F4C5C"
            background="transparent"
            className="absolute inset-x-0 bottom-0 h-full w-full [mask-image:radial-gradient(50%_50%,white,transparent_85%)]"
          />
        )}
      </div>
    </section>
  );
}
