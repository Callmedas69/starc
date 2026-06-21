import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Tone = "accent" | "success" | "muted" | "warning";

const tones: Record<Tone, string> = {
  accent: "bg-accent/10 text-accent",
  success: "bg-success/10 text-success",
  warning: "bg-warning/10 text-warning",
  muted: "bg-surface text-muted border border-border",
};

export function Badge({
  children,
  tone = "muted",
  className,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-small font-medium",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
