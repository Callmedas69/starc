import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Centered page container. `narrow` caps at 800px (reading width). */
export function Container({
  children,
  narrow = false,
  className,
}: {
  children: ReactNode;
  narrow?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-6",
        narrow ? "max-w-[800px]" : "max-w-[1280px]",
        className,
      )}
    >
      {children}
    </div>
  );
}
