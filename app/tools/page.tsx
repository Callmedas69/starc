import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { ToolsDirectory } from "@/components/tools/tools-directory";

export const metadata: Metadata = {
  title: "Tools",
  description:
    "The essential Arc tools: core infrastructure, identity, commerce, payments, and development.",
};

export default function ToolsPage() {
  return (
    <Container className="py-12 md:py-16">
      <div className="mb-10 max-w-2xl">
        <h1 className="text-h1 font-bold tracking-tight">Tools</h1>
        <p className="mt-2 text-h4 text-muted">
          Everything you need to build on Arc, grouped by what it's for. Filter
          to find your next step.
        </p>
      </div>
      <ToolsDirectory />
    </Container>
  );
}
