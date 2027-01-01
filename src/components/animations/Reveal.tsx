"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { useReducedMotionPreference } from "@/components/animations/useReducedMotionPreference";

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotionPreference();
  return (
    <motion.div
      className={["reveal", className].filter(Boolean).join(" ")}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
