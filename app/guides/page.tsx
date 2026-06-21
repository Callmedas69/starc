import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { GuideCard } from "@/components/guides/guide-card";
import { getGuides } from "@/lib/guides";

export const metadata: Metadata = {
  title: "Guides",
  description:
    "Five core guides that take you from understanding Arc to building identity, commerce, and payment apps.",
};

export default function GuidesPage() {
  const guides = getGuides();

  return (
    <Container className="py-12 md:py-16">
      <div className="mb-10 max-w-2xl">
        <h1 className="text-h1 font-bold tracking-tight">Guides</h1>
        <p className="mt-2 text-h4 text-muted">
          Each guide follows What, Why, Do, Verify, Next. No dead ends, every
          one points you to your next step.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {guides.map((g) => (
          <GuideCard key={g.slug} guide={g} />
        ))}
      </div>
    </Container>
  );
}
