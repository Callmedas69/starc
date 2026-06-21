import Link from "next/link";
import { Check, BookOpen, CircleDot } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Mission, MissionState } from "@/types";

export function CurrentMissionCard({
  mission,
  state,
  onComplete,
  onStart,
}: {
  mission: Mission;
  state: MissionState;
  onComplete: () => void;
  onStart: () => void;
}) {
  return (
    <Card className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-2">
        <Badge tone="accent">Mission {mission.order}</Badge>
        <Badge tone="muted">{mission.phase}</Badge>
        {state === "in-progress" && (
          <span className="inline-flex items-center gap-1 text-small text-accent">
            <CircleDot size={14} /> In progress
          </span>
        )}
      </div>

      <div>
        <h2 className="text-h3 font-bold">{mission.title}</h2>
        <p className="mt-1 text-muted">{mission.objective}</p>
      </div>

      <div className="rounded-[var(--radius-sm)] bg-surface p-4">
        <p className="text-small">
          <span className="font-semibold">Why this matters: </span>
          <span className="text-muted">{mission.why}</span>
        </p>
      </div>

      <div>
        <h3 className="mb-2 text-small font-semibold uppercase tracking-wide text-muted">
          Actions
        </h3>
        <ol className="flex flex-col gap-2">
          {mission.actions.map((a, i) => (
            <li key={i} className="flex gap-3 text-body">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/10 text-small font-semibold text-accent">
                {i + 1}
              </span>
              <span>{a}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="flex items-start gap-2 rounded-[var(--radius-sm)] border border-border p-4">
        <Check size={18} className="mt-0.5 shrink-0 text-success" />
        <p className="text-small">
          <span className="font-semibold">Verify: </span>
          <span className="text-muted">{mission.verify}</span>
        </p>
      </div>

      {mission.guideSlug && (
        <Link
          href={`/guides/${mission.guideSlug}`}
          className="inline-flex items-center gap-2 text-small font-medium text-accent hover:underline"
        >
          <BookOpen size={16} /> Open the related guide
        </Link>
      )}

      <div className="flex flex-wrap gap-3 border-t border-border pt-5">
        <Button onClick={onComplete}>
          <Check size={18} /> Mark complete
        </Button>
        {state !== "in-progress" && (
          <Button variant="secondary" onClick={onStart}>
            I&apos;m working on it
          </Button>
        )}
        <span className="ml-auto self-center text-small text-muted">
          Reward: <span className="font-medium text-foreground">{mission.reward}</span>
        </span>
      </div>
    </Card>
  );
}
