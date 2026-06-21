import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { StartHereClient } from "@/components/missions/start-here-client";

export const metadata: Metadata = {
  title: "Start Here",
  description:
    "Six guided missions that take you from understanding Arc to shipping your first project.",
};

export default function StartHerePage() {
  return (
    <Container className="py-12 md:py-16">
      <div className="mb-10 max-w-2xl">
        <h1 className="text-h1 font-bold tracking-tight">Start Here</h1>
        <p className="mt-2 text-h4 text-muted">
          Six missions, one objective each. Complete them in order and watch
          your progress build toward Arc Navigator.
        </p>
      </div>
      <StartHereClient />
    </Container>
  );
}
