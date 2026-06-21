import { Award } from "lucide-react";
import type { BuilderStatus } from "@/types";
import { cn } from "@/lib/cn";

export function StatusBadge({
  status,
  className,
}: {
  status: BuilderStatus;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-3 py-1 text-small font-semibold text-accent",
        className,
      )}
    >
      <Award size={14} />
      {status}
    </span>
  );
}
