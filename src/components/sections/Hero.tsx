"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { useReducedMotionPreference } from "@/components/animations/useReducedMotionPreference";
import { MagneticLink } from "@/components/animations/MagneticLink";

const titleContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.08 } },
};

const titleWord = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const PortfolioScene = dynamic(() => import("@/components/three/PortfolioScene"), {
  ssr: false,
  loading: () => <div className="scene-fallback" role="status">Preparing workstation…</div>,
});

export function Hero() {
  const reduce = useReducedMotionPreference();
  const reveal = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduce ? 0 : 0.7, delay },
  });

  return (
    <section className="hero" id="top">
      <div className="contours" aria-hidden="true">
        <span className="contour" /><span className="contour" /><span className="contour" />
      </div>
      <div className="container hero-grid">
        <div className="hero-copy">
          <motion.div className="hero-kicker" {...reveal(0.05)}>Software Engineer</motion.div>
          <motion.h1
            aria-label="Hi, I’m Ayo. Software Engineer"
            variants={titleContainer}
            initial={reduce ? "visible" : "hidden"}
            animate="visible"
          >
            <span className="hero-title-line" aria-hidden="true">
              {["Hi,", "I’m", "Ayo."].map((word) => (
                <motion.span className="hero-title-word" variants={titleWord} key={word}>{word}</motion.span>
              ))}
            </span>
            <span className="hero-title-line hero-title-secondary" aria-hidden="true">
              {["Software", "Engineer"].map((word) => (
                <motion.span className="hero-title-word" variants={titleWord} key={word}>{word}</motion.span>
              ))}
            </span>
          </motion.h1>
          <motion.p {...reveal(0.22)}>
            I build thoughtful digital experiences, scalable applications and solutions that turn complex ideas into useful products.
          </motion.p>
          <motion.div className="button-row" {...reveal(0.32)}>
            <MagneticLink className="primary-button" href="#work">
              Explore work <ArrowDown size={17} />
            </MagneticLink>
            <a className="text-button" href="https://github.com/" target="_blank" rel="noreferrer" aria-label="Visit GitHub profile">
              GitHub
            </a>
          </motion.div>
        </div>
        <motion.div
          className="scene-wrap"
          initial={reduce ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: reduce ? 0 : 1, delay: 0.2 }}
        >
          <PortfolioScene />
        </motion.div>
      </div>
      <a className="hero-scroll-indicator" href="#about">
        <span>Scroll to explore</span>
        <i aria-hidden="true" />
      </a>
    </section>
  );
}
