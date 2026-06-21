import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { GuideCard } from "@/components/guides/guide-card";
import { getGuides } from "@/lib/guides";

export const metadata: Metadata = {
  title: "Guides",
  description:
    "Two reads get you to your first Arc deploy. The rest go deeper on Arc's agent standards once you have shipped.",
};

/** The two guides on the critical path to a first deploy. Everything else is post-ship depth. */
const DEPLOY_PATH = ["what-is-arc", "build-your-first-project"];

export default function GuidesPage() {
  const guides = getGuides();
  const path = guides.filter((g) => DEPLOY_PATH.includes(g.slug));
  const deeper = guides.filter((g) => !DEPLOY_PATH.includes(g.slug));

  return (
    <Container className="py-12 md:py-16">
      <div className="mb-10 max-w-2xl">
        <h1 className="text-h1 font-bold tracking-tight">Guides</h1>
        <p className="mt-2 text-h4 text-muted">
          Two reads get you to your first deploy. The rest go deeper once you
          have shipped.
        </p>
      </div>

      <section className="mb-14">
        <div className="mb-4">
          <h2 className="text-h2 font-bold">The path to your first deploy</h2>
          <p className="mt-1 text-muted">
            Start here. These two take you from curious to a live contract on
            Arc.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {path.map((g) => (
            <GuideCard key={g.slug} guide={g} />
          ))}
        </div>
      </section>

      <section>
        <div className="mb-4">
          <h2 className="text-h2 font-bold">Go deeper after you ship</h2>
          <p className="mt-1 text-muted">
            Arc's agent standards. Read these once you have your first deploy.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {deeper.map((g) => (
            <GuideCard key={g.slug} guide={g} />
          ))}
        </div>
      </section>
    </Container>
  );
}
