"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface SectionBridgeProps {
  from: string;
  to: string;
  height?: number;
}

export default function SectionBridge({ from, to, height = 96 }: SectionBridgeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <div
      ref={ref}
      className="relative overflow-hidden"
      style={{ height, background: `linear-gradient(to bottom, ${from}, ${to})` }}
    >
      <motion.div
        className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent"
        variants={{
          hidden: { x: "-100%" },
          visible: { x: "300%" },
        }}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        transition={{ duration: 1.4, ease: [0.4, 0, 0.2, 1] }}
      />
    </div>
  );
}
