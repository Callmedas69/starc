import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { LinkButton } from "@/components/ui/button";
import { Hero } from "@/components/home/hero";
import { JourneyFlow } from "@/components/home/journey-flow";
import { GuideCard } from "@/components/guides/guide-card";
import { ToolCard } from "@/components/tools/tool-card";
import { getGuides } from "@/lib/guides";
import { getFeaturedTools } from "@/lib/tools";

export default function HomePage() {
  const guides = getGuides().slice(0, 3);
  const tools = getFeaturedTools();

  return (
    <>
      <Hero />

      <Section>
        <Container>
          <div className="mb-10 max-w-xl">
            <h2 className="text-h2 font-bold">The builder journey</h2>
            <p className="mt-2 text-muted">
              Four phases take you from understanding Arc to shipping on it.
            </p>
          </div>
          <JourneyFlow />
        </Container>
      </Section>

      <Section surface>
        <Container>
          <div className="mb-10 flex items-end justify-between gap-4">
            <div className="max-w-xl">
              <h2 className="text-h2 font-bold">Start with the guides</h2>
              <p className="mt-2 text-muted">
                The first two get you to a live deploy. Everything after is
                depth for once you have shipped.
              </p>
            </div>
            <LinkButton href="/guides" variant="ghost" className="hidden sm:inline-flex">
              All guides <ArrowRight size={16} />
            </LinkButton>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {guides.map((g) => (
              <GuideCard key={g.slug} guide={g} />
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="mb-10 flex items-end justify-between gap-4">
            <div className="max-w-xl">
              <h2 className="text-h2 font-bold">Tools you'll need</h2>
              <p className="mt-2 text-muted">
                The essentials to get from zero to your first deployment.
              </p>
            </div>
            <LinkButton href="/tools" variant="ghost" className="hidden sm:inline-flex">
              All tools <ArrowRight size={16} />
            </LinkButton>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {tools.map((t) => (
              <ToolCard key={t.name} tool={t} />
            ))}
          </div>
        </Container>
      </Section>

      <Section surface>
        <Container narrow className="text-center">
          <h2 className="text-h2 font-bold">Ready to build on Arc?</h2>
          <p className="mt-2 text-muted">
            Follow six missions from understanding Arc to shipping your first
            project.
          </p>
          <div className="mt-6 flex justify-center">
            <LinkButton href="/start-here" size="lg">
              Start the journey <ArrowRight size={18} />
            </LinkButton>
          </div>
        </Container>
      </Section>
    </>
  );
}
