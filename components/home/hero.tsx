import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { LinkButton } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="border-b border-border bg-surface">
      <Container className="flex flex-col items-center gap-6 py-24 text-center md:py-32">
        <span className="rounded-full border border-border bg-background px-3 py-1 text-small font-medium text-muted">
          Onboarding for Arc builders
        </span>
        <h1 className="max-w-3xl text-h1 font-bold tracking-tight md:text-display">
          Start At Arc
        </h1>
        <p className="max-w-xl text-h4 text-muted">
          Go from curious to shipping your first Arc project: guided, step by
          step, no dead ends.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <LinkButton href="/start-here" size="lg">
            Start the journey <ArrowRight size={18} />
          </LinkButton>
          <LinkButton href="/guides" size="lg" variant="secondary">
            Browse guides
          </LinkButton>
        </div>
      </Container>
    </section>
  );
}
