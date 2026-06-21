import { BookOpen, Wrench, Hammer, Rocket } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const steps: { icon: LucideIcon; label: string; sub: string }[] = [
  { icon: BookOpen, label: "Learn", sub: "Understand Arc" },
  { icon: Wrench, label: "Setup", sub: "Wallet & environment" },
  { icon: Hammer, label: "Build", sub: "Deploy a project" },
  { icon: Rocket, label: "Ship", sub: "Explore & specialize" },
];

export function JourneyFlow() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, i) => (
        <div
          key={step.label}
          className="flex flex-col gap-2 rounded-[var(--radius-md)] border border-border bg-background p-6"
        >
          <div className="flex items-center justify-between">
            <step.icon className="text-accent" size={24} />
            <span className="text-small font-medium text-muted">
              0{i + 1}
            </span>
          </div>
          <h3 className="text-h4 font-semibold">{step.label}</h3>
          <p className="text-small text-muted">{step.sub}</p>
        </div>
      ))}
    </div>
  );
}
