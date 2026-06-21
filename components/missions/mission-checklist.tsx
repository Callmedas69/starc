import { Check, CircleDot, Circle } from "lucide-react";
import type { MissionState } from "@/types";
import { missions } from "@/data/missions";
import { cn } from "@/lib/cn";

function StateIcon({ state }: { state: MissionState }) {
  if (state === "completed") return <Check size={18} className="text-success" />;
  if (state === "in-progress") return <CircleDot size={18} className="text-accent" />;
  return <Circle size={18} className="text-border" />;
}

export function MissionChecklist({
  stateOf,
  currentId,
}: {
  stateOf: (id: string) => MissionState;
  currentId: string | null;
}) {
  return (
    <ul className="flex flex-col gap-1">
      {missions.map((m) => {
        const state = stateOf(m.id);
        const isCurrent = m.id === currentId;
        return (
          <li
            key={m.id}
            className={cn(
              "flex items-center gap-3 rounded-[var(--radius-sm)] px-3 py-2",
              isCurrent && "bg-accent/5",
            )}
          >
            <StateIcon state={state} />
            <span
              className={cn(
                "text-small",
                state === "completed"
                  ? "text-muted line-through"
                  : isCurrent
                    ? "font-semibold text-foreground"
                    : "text-foreground",
              )}
            >
              {m.order}. {m.title}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
