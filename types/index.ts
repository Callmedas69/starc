// STARC shared types

export type MissionState = "not-started" | "in-progress" | "completed";

export type BuilderStatus =
  | "Explorer"
  | "Builder"
  | "Creator"
  | "Contributor"
  | "Arc Navigator";

export type Difficulty = "beginner" | "intermediate" | "advanced";

export type ToolCategory =
  | "Core"
  | "Identity"
  | "Commerce"
  | "Payments"
  | "Development";

export interface Mission {
  id: string;
  order: number;
  title: string;
  phase: string; // e.g. "Foundation", "Setup", "Build", "Expansion"
  objective: string;
  why: string;
  actions: string[];
  verify: string;
  reward: string; // builder status badge earned
  nextId: string | null;
  /** Optional related guide slug to deep-link into */
  guideSlug?: string;
}

export interface GuideMeta {
  slug: string;
  title: string;
  description: string;
  published: boolean;
  difficulty: Difficulty;
  category: string;
  readTime?: number; // minutes
}

export interface Guide extends GuideMeta {
  html: string; // rendered from markdown body
}

export interface Tool {
  name: string;
  description: string;
  url: string;
  category: ToolCategory;
  whyItMatters: string;
  featured?: boolean;
}
