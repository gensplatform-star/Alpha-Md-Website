"use client";

import Image from "next/image";
import { Target, Lightbulb, Handshake, Zap, type LucideIcon } from "lucide-react";
import { FadeUp, StaggerContainer, StaggerItem } from "../ScrollAnimations";

const FOUNDERS = [
  {
    name: "Jiggs Barasara",
    role: "Co-Founder",
    photo: "/founder-jiggs.webp",
    linkedin: "https://www.linkedin.com/in/jiggs-barasara/",
  },
  {
    name: "Vijayalakshmi Balakrishnan",
    role: "Co-Founder",
    photo: "/founder-vijaya.webp",
    linkedin: "https://www.linkedin.com/in/vijayalakshmibalakrishnanfounder/",
  },
];

const VALUES: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: Target,
    title: "Results over activity",
    body: "We measure our work by outcomes for patients and clinicians, not by output.",
  },
  {
    icon: Lightbulb,
    title: "Always searching",
    body: "New insights, better methods, sharper questions — innovation is a habit, not an event.",
  },
  {
    icon: Handshake,
    title: "Impact through collaboration",
    body: "The best solutions in healthcare are built together, never alone.",
  },
  {
    icon: Zap,
    title: "Effective and efficient",
    body: "Solutions that work in the real world — in clinics and homes, not just on paper.",
  },
];

function LinkedInIcon() {
  return (
    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
    </svg>
  );
}

export default function FoundersTeam() {
  return (
    <>
      {/* Founders */}
      <section className="py-20 md:py-36 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-3xl mx-auto">
          <FadeUp className="mb-12 md:mb-16" delay={0.05}>
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--foreground)] mb-4">
              The people who started it
            </h2>
            <p className="text-lg text-[var(--foreground)]/70 leading-relaxed">
              Two founders, one conviction: that healthcare improves fastest
              when data, research, and empathy work together.
            </p>
          </FadeUp>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {FOUNDERS.map((founder) => (
              <StaggerItem key={founder.name}>
                <div className="flex items-center gap-5 p-6 bg-[var(--background)] rounded-2xl border border-black/5">
                  <Image
                    src={founder.photo}
                    alt={`Portrait of ${founder.name}`}
                    width={80}
                    height={80}
                    className="w-20 h-20 rounded-full flex-shrink-0 shadow-sm ring-1 ring-black/5 object-cover"
                  />
                  <div className="min-w-0">
                    <p className="font-bold text-[var(--foreground)] leading-snug">
                      {founder.name}
                    </p>
                    <p className="text-sm text-[var(--foreground)]/65 mb-2">{founder.role}</p>
                    <a
                      href={founder.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--primary)] hover:text-[var(--accent)] transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] rounded-md"
                    >
                      <LinkedInIcon />
                      LinkedIn
                    </a>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Team + values */}
      <section className="py-20 md:py-36 px-4 sm:px-6 lg:px-8 bg-[var(--background)] border-y border-black/5">
        <div className="max-w-[1100px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <FadeUp delay={0.05}>
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--foreground)] mb-6">
              The team carrying it forward
            </h2>
            <p className="text-lg text-[var(--foreground)]/70 leading-relaxed mb-6">
              We are economists, public health specialists, strategists, and
              problem-solvers — a young team full of energy, enthusiasm, and
              fresh perspectives.
            </p>
            <p className="text-lg text-[var(--foreground)]/70 leading-relaxed">
              Different backgrounds mean we approach every problem from more
              than one angle — and it shows in what we build.
            </p>
          </FadeUp>

          <StaggerContainer className="flex flex-col gap-8">
            {VALUES.map((value) => {
              const Icon = value.icon;
              return (
                <StaggerItem key={value.title}>
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-[var(--primary)]" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[var(--foreground)] mb-1">{value.title}</h3>
                      <p className="text-[var(--foreground)]/70 leading-relaxed">{value.body}</p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>

        {/* The faces behind the work */}
        <FadeUp className="max-w-[1100px] mx-auto mt-14 md:mt-20" delay={0.1}>
          <div className="rounded-2xl overflow-hidden shadow-xl border border-black/5">
            <Image
              src="/team-grid.webp"
              alt="Portrait grid of the Alpha MD team — economists, public health specialists, strategists, and problem-solvers"
              width={1920}
              height={1080}
              className="w-full h-auto"
              sizes="(max-width: 1100px) 100vw, 1100px"
            />
          </div>
          <p className="text-sm text-[var(--foreground)]/65 text-center mt-4">
            The Alpha MD team — the people writing the next chapters.
          </p>
        </FadeUp>
      </section>
    </>
  );
}
