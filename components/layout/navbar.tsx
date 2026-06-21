"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";

const links = [
  { href: "/", label: "Home" },
  { href: "/start-here", label: "Start Here" },
  { href: "/guides", label: "Guides" },
  { href: "/tools", label: "Tools" },
];

export function Navbar() {
  const pathname = usePathname();

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-6">
        <Link href="/" className="text-h4 font-bold tracking-tight">
          STARC
        </Link>
        <ul className="flex items-center gap-1">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={cn(
                  "rounded-[var(--radius-sm)] px-3 py-2 text-small font-medium transition-colors",
                  isActive(link.href)
                    ? "text-accent"
                    : "text-muted hover:text-foreground hover:bg-surface",
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
