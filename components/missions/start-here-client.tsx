"use client";

import { ArrowRight, RotateCcw, Rocket, Trophy } from "lucide-react";
import { Card } from "@/components/ui/card";
import { ProgressBar } from "@/components/ui/progress-bar";
import { Button, LinkButton } from "@/components/ui/button";
import { StatusBadge } from "@/components/missions/status-badge";
import { MissionChecklist } from "@/components/missions/mission-checklist";
import { CurrentMissionCard } from "@/components/missions/current-mission-card";
import { useProgress } from "@/components/missions/use-progress";
import { getMission } from "@/data/missions";

export function StartHereClient() {
  const p = useProgress();

  // Stable placeholder during SSR / before localStorage read.
  if (!p.mounted) {
    return (
      <div className="h-64 animate-pulse rounded-[var(--radius-md)] border border-border bg-surface" />
    );
  }

  const next = p.currentMission?.nextId ? getMission(p.currentMission.nextId) : null;
  const allDone = p.currentMission === null;
  // The first deploy is the activation milestone. Celebrate it the moment it lands,
  // while the only remaining mission is the ecosystem expansion.
  const shipped = !allDone && p.stateOf("deploy-first-project") === "completed";

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[300px_1fr]">
      {/* Progress sidebar */}
      <aside className="flex flex-col gap-6 lg:sticky lg:top-24 lg:self-start">
        <Card className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <span className="text-small font-semibold uppercase tracking-wide text-muted">
              Your progress
            </span>
            <StatusBadge status={p.status} />
          </div>
          <div>
            <div className="mb-2 flex items-baseline justify-between">
              <span className="text-h2 font-bold">{Math.round(p.pct)}%</span>
              <span className="text-small text-muted">
                {p.completed} / {p.total} missions
              </span>
            </div>
            <ProgressBar value={p.pct} />
          </div>
        </Card>

        <Card>
          <h2 className="mb-3 text-small font-semibold uppercase tracking-wide text-muted">
            Missions
          </h2>
          <MissionChecklist
            stateOf={p.stateOf}
            currentId={p.currentMission?.id ?? null}
          />
        </Card>

        {p.completed > 0 && (
          <button
            onClick={p.reset}
            className="inline-flex items-center gap-1.5 self-start text-small text-muted hover:text-foreground"
          >
            <RotateCcw size={14} /> Reset progress
          </button>
        )}
      </aside>

      {/* Active mission */}
      <div className="flex flex-col gap-6">
        {allDone ? (
          <Card className="flex flex-col items-center gap-4 py-12 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-success/10">
              <Trophy size={32} className="text-success" />
            </div>
            <h2 className="text-h2 font-bold">You&apos;re an Arc Navigator</h2>
            <p className="max-w-md text-muted">
              You completed all six missions, from understanding Arc to
              shipping and exploring the ecosystem. Pick a track and go deeper.
            </p>
            <LinkButton href="/tools" size="lg">
              Explore the tools <ArrowRight size={18} />
            </LinkButton>
          </Card>
        ) : (
          <>
            {shipped && (
              <Card className="flex flex-col items-start gap-3 border-success/40 bg-success/5">
                <div className="flex items-center gap-2">
                  <Rocket size={20} className="text-success" />
                  <h2 className="text-h4 font-bold">You shipped on Arc</h2>
                </div>
                <p className="text-muted">
                  Your first deploy is live. That is the milestone most builders
                  never reach. One mission left: explore the ecosystem and pick
                  what to build next.
                </p>
                <LinkButton href="/tools" variant="secondary">
                  Browse the tools <ArrowRight size={16} />
                </LinkButton>
              </Card>
            )}

            <CurrentMissionCard
              mission={p.currentMission!}
              state={p.stateOf(p.currentMission!.id)}
              onComplete={() => p.markComplete(p.currentMission!.id)}
              onStart={() => p.setInProgress(p.currentMission!.id)}
            />

            {next && (
              <Card className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-small text-muted">Up next</p>
                  <p className="font-semibold">
                    {next.order}. {next.title}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  onClick={() => p.markComplete(p.currentMission!.id)}
                >
                  Skip ahead <ArrowRight size={16} />
                </Button>
              </Card>
            )}
          </>
        )}
      </div>
    </div>
  );
}
