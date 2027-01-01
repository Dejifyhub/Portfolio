"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { PanInfo } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useCallback, useState, useSyncExternalStore, type CSSProperties, type KeyboardEvent } from "react";
import { projects } from "@/data/portfolio";
import type { Project, ProjectCategory } from "@/types/project";
import { Reveal } from "@/components/animations/Reveal";
import { ProjectArtwork } from "@/components/projects/ProjectArtwork";
import { useReducedMotionPreference } from "@/components/animations/useReducedMotionPreference";

const filters: ProjectCategory[] = [
  "All Projects",
  "Web Applications",
  "Mobile Applications",
  "Fintech",
  "E-commerce",
  "Social & Entertainment",
  "Productivity & Management",
  "Health & Fitness",
];

function subscribeToViewport(callback: () => void) {
  window.addEventListener("resize", callback, { passive: true });
  return () => window.removeEventListener("resize", callback);
}

function getViewportMode() {
  if (window.innerWidth <= 720) return "mobile";
  if (window.innerWidth <= 980) return "tablet";
  return "desktop";
}

function getOffset(index: number, activeIndex: number, count: number) {
  let offset = index - activeIndex;
  if (offset > count / 2) offset -= count;
  if (offset < -count / 2) offset += count;
  return offset;
}

function ProjectCard({
  project,
  offset,
  index,
  reduceMotion,
  step,
}: {
  project: Project;
  offset: number;
  index: number;
  reduceMotion: boolean;
  step: number;
}) {
  const distance = Math.abs(offset);
  const isActive = offset === 0;
  const sizes = [1, 0.86, 0.72];

  return (
    <motion.article
      className="carousel-card"
      aria-hidden={!isActive}
      initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.94 }}
      animate={{
        x: offset * step,
        y: distance * 12,
        rotateY: offset * -19,
        rotateZ: offset * -1.1,
        scale: sizes[Math.min(distance, 2)],
        opacity: distance === 0 ? 1 : distance === 1 ? 0.76 : 0.38,
        zIndex: 10 - distance,
      }}
      exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.64, y: 36 }}
      transition={
        reduceMotion
          ? { duration: 0.01 }
          : { type: "spring", stiffness: 105, damping: 19, mass: 0.9 }
      }
      style={{
        transformOrigin: offset < 0 ? "right center" : "left center",
        pointerEvents: isActive ? "auto" : "none",
        "--project-accent": project.accent,
      } as CSSProperties}
      data-project-index={index}
    >
      <div className="carousel-card-inner">
        <div className="carousel-art-frame">
          <ProjectArtwork project={project} active={isActive} />
          <span className="illustration-label">Illustrative preview</span>
          <span className="carousel-sequence">{String(index + 1).padStart(2, "0")}</span>
        </div>
        <div className="carousel-card-content">
          <div className="carousel-card-heading">
            <span className="eyebrow">{project.categoryLabel}</span>
            <span className="carousel-status">{project.status}</span>
          </div>
          <h3>{project.name}</h3>
          <p>{project.shortDescription}</p>
          <div className={`carousel-card-footer${project.liveUrl ? " has-live-link" : ""}`}>
            <div className="tags" aria-label="Technology stack">
              {project.technologies.length > 0
                ? project.technologies.slice(0, 3).map((technology) => (
                    <span className="tag" key={technology}>{technology}</span>
                  ))
                : <span className="stack-placeholder">Stack details not supplied</span>}
              {project.technologies.length > 3 && (
                <span className="tag">+{project.technologies.length - 3}</span>
              )}
            </div>
            <div className="project-card-actions">
              <Link
                className="project-link"
                href={`/projects/${project.slug}`}
                tabIndex={isActive ? 0 : -1}
                aria-label={`View ${project.liveUrl ? "project details" : "project"}: ${project.name}`}
              >
                {project.liveUrl ? "Project details" : "View project"} <ArrowUpRight size={16} />
              </Link>
              {project.liveUrl && (
                <a
                  className="project-link"
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={isActive ? 0 : -1}
                  aria-label={`View live project: ${project.name} (opens in a new tab)`}
                >
                  View Live Project <ArrowUpRight size={16} />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All Projects");
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotionPreference();
  const viewportMode = useSyncExternalStore(
    subscribeToViewport,
    getViewportMode,
    () => "desktop",
  );
  const projectsInView = activeCategory === "All Projects"
    ? projects
    : projects.filter((project) => project.category === activeCategory);
  const step = viewportMode === "mobile" ? 250 : viewportMode === "tablet" ? 278 : 330;
  const activeProject = projectsInView[activeIndex];

  const move = useCallback((direction: number) => {
    setActiveIndex((current) =>
      (current + direction + projectsInView.length) % projectsInView.length,
    );
  }, [projectsInView.length]);

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      move(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      move(-1);
    }
  }

  function selectCategory(category: ProjectCategory) {
    setActiveCategory(category);
    setActiveIndex(0);
  }

  function handleDragEnd(_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) {
    if (info.offset.x < -55) move(1);
    if (info.offset.x > 55) move(-1);
  }

  return (
    <section className="section projects-section" id="work">
      <div className="container">
        <Reveal>
          <div className="projects-heading-row">
            <div>
              <span className="eyebrow">03 / Selected work</span>
              <h2 className="section-heading">Built to solve real problems.</h2>
            </div>
            <p className="projects-intro">A rotating view of ideas, interfaces and products in progress.</p>
          </div>
        </Reveal>

        <div className="project-filters" role="tablist" aria-label="Filter projects">
          {filters.filter((filter) =>
            filter === "All Projects" || projects.some((project) => project.category === filter)
          ).map((filter) => (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={activeCategory === filter}
              className={activeCategory === filter ? "active" : ""}
              onClick={() => selectCategory(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="carousel-shell">
          <div
            className="carousel-stage"
            role="region"
            aria-label="Project carousel"
            aria-roledescription="carousel"
            tabIndex={0}
            onKeyDown={handleKeyDown}
          >
            <div className="carousel-track-glow" aria-hidden="true" />
            <motion.div
              className="carousel-track"
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.12}
              dragMomentum={false}
              onDragEnd={handleDragEnd}
              style={{ touchAction: "pan-y" }}
            >
              <AnimatePresence initial={false}>
                {projectsInView.map((project, index) => {
                  const offset = getOffset(index, activeIndex, projectsInView.length);
                  if (Math.abs(offset) > 2) return null;
                  return (
                    <ProjectCard
                      key={project.slug}
                      project={project}
                      index={index}
                      offset={offset}
                      reduceMotion={Boolean(reduceMotion)}
                      step={step}
                    />
                  );
                })}
              </AnimatePresence>
            </motion.div>
          </div>

          <div className="carousel-controls">
            <button className="carousel-arrow" type="button" onClick={() => move(-1)} aria-label="Previous project" disabled={projectsInView.length <= 1}>
              <ArrowLeft size={18} />
            </button>
            <div className="carousel-position" aria-live="polite">
              <span>{String(activeIndex + 1).padStart(2, "0")}</span>
              <span className="carousel-position-rule"><i style={{ width: `${((activeIndex + 1) / projectsInView.length) * 100}%` }} /></span>
              <span>{String(projectsInView.length).padStart(2, "0")}</span>
            </div>
            <button className="carousel-arrow" type="button" onClick={() => move(1)} aria-label="Next project" disabled={projectsInView.length <= 1}>
              <ArrowRight size={18} />
            </button>
            <span className="carousel-current-name">{activeProject?.name}</span>
          </div>
          <p className="carousel-hint">Drag to explore <span aria-hidden="true">·</span> Use ← → keys</p>
        </div>
      </div>
    </section>
  );
}
