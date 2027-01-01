"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useReducedMotionPreference } from "@/components/animations/useReducedMotionPreference";

const steps = [
  { number: "01", label: "Understand", detail: "Find the real need." },
  { number: "02", label: "Build", detail: "Make it useful and clear." },
  { number: "03", label: "Improve", detail: "Refine through feedback." },
];

export function AboutVisual() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotionPreference();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [18, -18]);

  return (
    <figure className="about-visual" ref={ref}>
      <motion.div className="about-visual-panel" style={{ y }}>
        <div className="about-visual-heading">
          <span>HOW I APPROACH THE WORK</span>
          <i aria-hidden="true" />
        </div>
        <div className="about-visual-track" aria-hidden="true">
          <span /><span /><span />
        </div>
        <ol className="about-visual-steps">
          {steps.map((step) => (
            <li key={step.number}>
              <span className="about-step-number">{step.number}</span>
              <strong>{step.label}</strong>
              <span>{step.detail}</span>
            </li>
          ))}
        </ol>
        <div className="about-visual-foot">
          <span className="about-visual-orb" aria-hidden="true" />
          Thoughtful from first question to finished detail
        </div>
      </motion.div>
      <figcaption className="sr-only">
        A three-step process: understand the need, build a useful solution, and improve through feedback.
      </figcaption>
    </figure>
  );
}
