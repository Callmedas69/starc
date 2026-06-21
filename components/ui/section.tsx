import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Vertical rhythm wrapper. `surface` tints the band. */
export function Section({
  children,
  surface = false,
  className,
}: {
  children: ReactNode;
  surface?: boolean;
  className?: string;
}) {
  return (
    <section className={cn("py-16 md:py-24", surface && "bg-surface", className)}>
      {children}
    </section>
  );
}
