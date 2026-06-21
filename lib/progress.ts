import type { BuilderStatus, MissionState } from "@/types";

export const STORAGE_KEY = "starc:missions";

export type ProgressMap = Record<string, MissionState>;

/** Builder-status tiers by completion %. Always returns a tier (Explorer at 0%). */
const TIERS: { min: number; status: BuilderStatus }[] = [
  { min: 100, status: "Arc Navigator" },
  { min: 75, status: "Contributor" },
  { min: 50, status: "Creator" },
  { min: 25, status: "Builder" },
  { min: 0, status: "Explorer" },
];

export function statusForPct(pct: number): BuilderStatus {
  return (TIERS.find((t) => pct >= t.min) ?? TIERS[TIERS.length - 1]).status;
}

export function completedCount(map: ProgressMap): number {
  return Object.values(map).filter((s) => s === "completed").length;
}

export function pctComplete(map: ProgressMap, total: number): number {
  if (total === 0) return 0;
  return (completedCount(map) / total) * 100;
}

export function readProgress(): ProgressMap {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as ProgressMap) : {};
  } catch {
    return {};
  }
}

export function writeProgress(map: ProgressMap): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
}
