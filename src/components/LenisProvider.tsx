"use client";

import { useEffect } from "react";
import { useReducedMotion } from "framer-motion";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function LenisProvider({ children }: { children: React.ReactNode }) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Respect user's motion preference — fall back to native scroll
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      autoRaf: false,          // we drive the RAF manually via GSAP ticker below
      lerp: 0.1,               // inertia: 10% of distance per frame — silky momentum
      wheelMultiplier: 0.6,    // normalize wheel speed — slow, premium feel
      touchMultiplier: 1.5,    // natural touch feel
      smoothWheel: true,
      infinite: false,
      overscroll: false,       // no bounce at page boundaries
    });

    // Keep GSAP ScrollTrigger in sync with Lenis's virtual scroll position
    lenis.on("scroll", () => ScrollTrigger.update());

    // Drive Lenis via GSAP's unified ticker — single RAF, no frame-doubling
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0); // prevent GSAP catching up on tab-focus lag

    return () => {
      lenis.destroy();
      gsap.ticker.remove(tick);
    };
  }, [prefersReducedMotion]);

  return <>{children}</>;
}
