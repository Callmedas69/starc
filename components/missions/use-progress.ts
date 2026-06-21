"use client";

import { useCallback, useEffect, useState } from "react";
import type { MissionState } from "@/types";
import {
  pctComplete,
  readProgress,
  statusForPct,
  writeProgress,
  type ProgressMap,
} from "@/lib/progress";
import { missions, TOTAL_MISSIONS } from "@/data/missions";

export function useProgress() {
  const [map, setMap] = useState<ProgressMap>({});
  const [mounted, setMounted] = useState(false);

  // Read localStorage only after mount to avoid SSR hydration mismatch.
  useEffect(() => {
    setMap(readProgress());
    setMounted(true);
  }, []);

  const update = useCallback((next: ProgressMap) => {
    setMap(next);
    writeProgress(next);
  }, []);

  const setState = useCallback(
    (id: string, state: MissionState) => {
      update({ ...map, [id]: state });
    },
    [map, update],
  );

  const markComplete = useCallback((id: string) => setState(id, "completed"), [setState]);
  const setInProgress = useCallback((id: string) => setState(id, "in-progress"), [setState]);
  const reset = useCallback(() => update({}), [update]);

  const stateOf = useCallback(
    (id: string): MissionState => map[id] ?? "not-started",
    [map],
  );

  const pct = pctComplete(map, TOTAL_MISSIONS);
  const status = statusForPct(pct);
  const completed = Object.values(map).filter((s) => s === "completed").length;

  // Current mission = first mission in order not yet completed.
  const currentMission =
    missions.find((m) => (map[m.id] ?? "not-started") !== "completed") ?? null;

  return {
    mounted,
    map,
    pct,
    status,
    completed,
    total: TOTAL_MISSIONS,
    currentMission,
    stateOf,
    markComplete,
    setInProgress,
    reset,
  };
}
