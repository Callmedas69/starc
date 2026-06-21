import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-2 px-6 py-10 text-small text-muted md:flex-row md:items-center md:justify-between">
        <p className="font-medium text-foreground">STARC: Start At Arc</p>
        <nav className="flex gap-4">
          <Link href="/start-here" className="hover:text-foreground">
            Start Here
          </Link>
          <Link href="/guides" className="hover:text-foreground">
            Guides
          </Link>
          <Link href="/tools" className="hover:text-foreground">
            Tools
          </Link>
        </nav>
        <p>The onboarding platform for Arc builders.</p>
      </div>
    </footer>
  );
}
