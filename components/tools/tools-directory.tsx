"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import { ToolCard } from "@/components/tools/tool-card";
import { tools, TOOL_CATEGORIES } from "@/lib/tools";
import type { ToolCategory } from "@/types";

type Filter = "All" | ToolCategory;

export function ToolsDirectory() {
  const [filter, setFilter] = useState<Filter>("All");
  const filters: Filter[] = ["All", ...TOOL_CATEGORIES];
  const shown = filter === "All" ? tools : tools.filter((t) => t.category === filter);

  return (
    <>
      <div className="mb-8 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              "rounded-full border px-4 py-1.5 text-small font-medium transition-colors",
              filter === f
                ? "border-accent bg-accent text-white"
                : "border-border text-muted hover:border-accent hover:text-foreground",
            )}
          >
            {f}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((t) => (
          <ToolCard key={t.name} tool={t} />
        ))}
      </div>
    </>
  );
}
