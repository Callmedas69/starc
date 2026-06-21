import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Content container. `interactive` adds hover lift (use for links). */
export function Card({
  children,
  interactive = false,
  className,
}: {
  children: ReactNode;
  interactive?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-[var(--radius-md)] border border-border bg-background p-6 shadow-[var(--shadow-card)]",
        interactive &&
          "transition-shadow transition-colors hover:shadow-[var(--shadow-hover)] hover:border-accent",
        className,
      )}
    >
      {children}
    </div>
  );
}
