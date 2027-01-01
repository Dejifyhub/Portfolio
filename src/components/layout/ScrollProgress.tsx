"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useReducedMotionPreference } from "@/components/animations/useReducedMotionPreference";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const reduceMotion = useReducedMotionPreference();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });
  return <motion.div className="scroll-progress" style={{ scaleX: reduceMotion ? scrollYProgress : scaleX }} aria-hidden="true" />;
}
