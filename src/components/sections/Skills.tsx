"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Reveal } from "@/components/animations/Reveal";
import { skills } from "@/data/portfolio";
import { TiltCard } from "@/components/projects/TiltCard";
import { useReducedMotionPreference } from "@/components/animations/useReducedMotionPreference";

export function Skills() {
  const [activeCategory, setActiveCategory] = useState("All");
  const reduceMotion = useReducedMotionPreference();
  const categories = ["All", ...skills.map((category) => category.title)];
  const visibleSkills = activeCategory === "All"
    ? skills
    : skills.filter((category) => category.title === activeCategory);

  return (
    <section className="section" id="skills">
      <div className="container">
        <Reveal>
          <span className="eyebrow">02 / Skills</span>
          <h2 className="section-heading">Tools for building complete products.</h2>
        </Reveal>
        <div className="skill-filters" role="tablist" aria-label="Filter technologies by category">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={activeCategory === category ? "active" : ""}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="skills-grid">
          <AnimatePresence mode="popLayout">
            {visibleSkills.map((category, index) => (
              <motion.div
                className="skill-card-shell"
                key={category.title}
                layout
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
                transition={{ duration: reduceMotion ? 0.01 : 0.35, delay: index * 0.045 }}
              >
                <TiltCard className="skill-card">
                  <div className="skill-card-heading">
                    <h3>{category.title}</h3>
                    <span>{String(category.items.length).padStart(2, "0")}</span>
                  </div>
                  <ul>
                    {category.items.map((item) => (
                      <li key={item}>
                        <span title={`Category: ${category.title}`}>{item}</span>
                        <i aria-hidden="true" />
                      </li>
                    ))}
                  </ul>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
