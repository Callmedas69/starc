import { ArrowUpRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Tool } from "@/types";

export function ToolCard({ tool }: { tool: Tool }) {
  return (
    <a
      href={tool.url}
      target="_blank"
      rel="noopener noreferrer"
      className="block"
    >
      <Card interactive className="flex h-full flex-col gap-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-h4 font-semibold">{tool.name}</h3>
          <ArrowUpRight size={18} className="shrink-0 text-muted" />
        </div>
        <Badge tone="muted">{tool.category}</Badge>
        <p className="text-small text-muted">{tool.description}</p>
        <p className="mt-auto text-small">
          <span className="font-medium text-foreground">Why it matters: </span>
          <span className="text-muted">{tool.whyItMatters}</span>
        </p>
      </Card>
    </a>
  );
}
