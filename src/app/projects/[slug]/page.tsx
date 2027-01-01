import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { getProjectBySlug, projects } from "@/data/portfolio";
import { notFound } from "next/navigation";
import { PageTransition } from "@/components/animations/PageTransition";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  return {
    title: project ? `${project.name} | Ayo` : "Project | Ayo",
    description: project?.shortDescription,
  };
}

export default function ProjectDetail({ params }: PageProps) {
  return (
    <Suspense
      fallback={
        <main className="project-detail">
          <div className="container detail-loading" role="status">
            Loading project details…
          </div>
        </main>
      }
    >
      <ProjectDetails params={params} />
    </Suspense>
  );
}

async function ProjectDetails({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const detailSections = [
    ["Problem", project.problem],
    ["Solution", project.solution],
    ["My engineering contribution", project.contribution],
    ["Technical architecture", project.architecture],
  ];

  return (
    <PageTransition>
      <Navbar />
      <main className="project-detail">
        <div className="container">
          <Link className="back-link" href="/#work"><ArrowLeft size={17} /> Back to projects</Link>
          <header className="detail-hero">
            <div>
              <span className="eyebrow">{project.categoryLabel}</span>
              <h1>{project.name}</h1>
            </div>
            <span className="detail-status">{project.status}</span>
          </header>

          <div className="detail-preview" style={{ "--project-accent": project.accent } as CSSProperties}>
            <div className="preview-grid" />
            <div className="detail-preview-mark">{project.name.slice(0, 1)}</div>
          </div>

          <section className="detail-overview">
            <span className="eyebrow">Overview</span>
            <p>{project.overview}</p>
          </section>

          <div className="detail-grid">
            {detailSections.map(([title, content]) => (
              <article className="detail-block" key={title}>
                <h2>{title}</h2>
                <p>{content}</p>
              </article>
            ))}
          </div>

          <section className="detail-bottom">
            <div>
              <span className="eyebrow">Technology stack</span>
              {project.technologies.length > 0 ? (
                <div className="tags">{project.technologies.map((technology) => <span className="tag" key={technology}>{technology}</span>)}</div>
              ) : <p className="body-copy">Technology details to be supplied.</p>}
            </div>
            <div>
              <span className="eyebrow">Key functionality</span>
              {project.functionality.length > 0 ? (
                <ul>{project.functionality.map((item) => <li key={item}>{item}</li>)}</ul>
              ) : <p className="body-copy">Functionality details to be supplied.</p>}
            </div>
          </section>

          <div className="detail-actions">
            {project.liveUrl ? (
              <a className="primary-button" href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`View live project: ${project.name} (opens in a new tab)`}>View Live Project <ArrowUpRight size={16} /></a>
            ) : (
              <span className="detail-unavailable">Live demonstration — not supplied</span>
            )}
            {project.repositoryUrl ? (
              <a className="text-button" href={project.repositoryUrl} target="_blank" rel="noreferrer">GitHub repository <ArrowUpRight size={16} /></a>
            ) : (
              <span className="detail-unavailable">GitHub repository — not supplied</span>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </PageTransition>
  );
}
