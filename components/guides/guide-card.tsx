import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { GuideMeta } from "@/types";

const difficultyTone = {
  beginner: "success",
  intermediate: "accent",
  advanced: "warning",
} as const;

export function GuideCard({ guide }: { guide: GuideMeta }) {
  return (
    <Link href={`/guides/${guide.slug}`} className="block">
      <Card interactive className="flex h-full flex-col gap-3">
        <div className="flex items-center gap-2">
          <Badge tone={difficultyTone[guide.difficulty]}>{guide.difficulty}</Badge>
          {guide.readTime ? (
            <span className="text-small text-muted">{guide.readTime} min</span>
          ) : null}
        </div>
        <h3 className="text-h4 font-semibold">{guide.title}</h3>
        <p className="flex-1 text-small text-muted">{guide.description}</p>
        <span className="inline-flex items-center gap-1 text-small font-medium text-accent">
          Read guide <ArrowRight size={14} />
        </span>
      </Card>
    </Link>
  );
}
