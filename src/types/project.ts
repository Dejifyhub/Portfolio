export type ProjectCategory =
  | "All Projects"
  | "Web Applications"
  | "Mobile Applications"
  | "Fintech"
  | "E-commerce"
  | "Social & Entertainment"
  | "Productivity & Management"
  | "Health & Fitness";

export type ProjectStatus = "Shipped" | "In development" | "Concept";
export type ProjectPreviewStyle =
  | "network"
  | "streaming"
  | "short-video"
  | "banking"
  | "point-of-sale"
  | "shopping"
  | "wellness"
  | "fitness"
  | "events"
  | "food"
  | "packaging"
  | "community";

export interface Project {
  slug: string;
  name: string;
  category: Exclude<ProjectCategory, "All Projects">;
  categoryLabel: string;
  status: ProjectStatus;
  shortDescription: string;
  overview: string;
  problem: string;
  solution: string;
  contribution: string;
  architecture: string;
  technologies: string[];
  functionality: string[];
  previewStyle: ProjectPreviewStyle;
  featured?: boolean;
  repositoryUrl?: string;
  liveUrl?: string;
  accent: string;
}
