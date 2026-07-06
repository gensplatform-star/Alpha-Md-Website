"use client";

import { User, Users, Globe2, type LucideIcon } from "lucide-react";
import { FadeUp, StaggerContainer, StaggerItem } from "../ScrollAnimations";

const DIMENSIONS: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: User,
    title: "Individuals",
    body: "Health that lasts a lifetime, supported by prevention, access, and everyday wellbeing rather than treatment alone.",
  },
  {
    icon: Users,
    title: "Communities",
    body: "Resilient communities with the knowledge, infrastructure, and care networks to look after their own health.",
  },
  {
    icon: Globe2,
    title: "The planet",
    body: "Recognising that human health and the environment depend on each other, and acting accordingly.",
  },
];

export default function HealthSustainability() {
  return (
    <section className="py-20 md:py-36 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-[1100px] mx-auto">
        <FadeUp className="max-w-3xl mb-14 md:mb-20" delay={0.05}>
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--foreground)] mb-6">
            We measure our work in health sustainability
          </h2>
          <p className="text-lg text-[var(--foreground)]/70 leading-relaxed mb-4">
            Health sustainability means creating the conditions that support
            good health and wellbeing for all. It recognises the
            interdependence of health and environment, and works to promote
            the long-term wellbeing of individuals, communities, and the
            planet as a whole.
          </p>
          <p className="text-lg text-[var(--foreground)]/70 leading-relaxed">
            It is a comprehensive framework that extends beyond traditional
            healthcare, because the biggest health challenges of our time,
            from climate change to poverty and inequality, do not start in
            hospitals.
          </p>
        </FadeUp>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {DIMENSIONS.map((dim) => {
            const Icon = dim.icon;
            return (
              <StaggerItem key={dim.title}>
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-[var(--primary)]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[var(--foreground)] mb-1">{dim.title}</h3>
                    <p className="text-[var(--foreground)]/70 leading-relaxed">{dim.body}</p>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
