"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { useReducedMotionPreference } from "@/components/animations/useReducedMotionPreference";

export function PageTransition({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotionPreference();

  return (
    <motion.div
      className="page-transition"
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reduceMotion ? 0 : 0.45, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
