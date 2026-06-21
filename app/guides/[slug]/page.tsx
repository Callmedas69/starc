import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { LinkButton } from "@/components/ui/button";
import { getGuideBySlug, getGuideSlugs, getNextGuide } from "@/lib/guides";

export function generateStaticParams() {
  return getGuideSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = await getGuideBySlug(slug);
  if (!guide) return { title: "Guide not found" };
  return { title: guide.title, description: guide.description };
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = await getGuideBySlug(slug);
  if (!guide) notFound();

  const next = getNextGuide(slug);

  return (
    <Container narrow className="py-12 md:py-16">
      <Link
        href="/guides"
        className="mb-8 inline-flex items-center gap-1.5 text-small text-muted hover:text-foreground"
      >
        <ArrowLeft size={14} /> All guides
      </Link>

      <div className="mb-3 flex items-center gap-2">
        <Badge tone="accent">{guide.category}</Badge>
        <Badge tone="muted">{guide.difficulty}</Badge>
        {guide.readTime ? (
          <span className="text-small text-muted">{guide.readTime} min read</span>
        ) : null}
      </div>

      <h1 className="text-h1 font-bold tracking-tight">{guide.title}</h1>
      <p className="mt-2 text-h4 text-muted">{guide.description}</p>

      <article
        className="prose-guide mt-10"
        dangerouslySetInnerHTML={{ __html: guide.html }}
      />

      <div className="mt-12 border-t border-border pt-8">
        {next ? (
          <Link
            href={`/guides/${next.slug}`}
            className="group flex items-center justify-between gap-4 rounded-[var(--radius-md)] border border-border p-5 transition-colors hover:border-accent"
          >
            <div>
              <p className="text-small text-muted">Next guide</p>
              <p className="text-h4 font-semibold">{next.title}</p>
            </div>
            <ArrowRight className="text-accent transition-transform group-hover:translate-x-1" />
          </Link>
        ) : (
          <div className="flex flex-col items-start gap-3 rounded-[var(--radius-md)] border border-border bg-surface p-5">
            <p className="font-semibold">That&apos;s the last core guide.</p>
            <p className="text-small text-muted">
              You have the full picture: identity, commerce, and payments. Put
              it to work.
            </p>
            <LinkButton href="/start-here">
              Back to your missions <ArrowRight size={16} />
            </LinkButton>
          </div>
        )}
      </div>
    </Container>
  );
}
