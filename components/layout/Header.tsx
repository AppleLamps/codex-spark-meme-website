"use client";

import Link from "next/link";
import { Laugh, Sparkles, SunMoon } from "lucide-react";
import { usePathname } from "next/navigation";
import { useTheme } from "@/hooks/useTheme";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home" },
  { href: "/editor", label: "Editor" },
];

export function Header() {
  const pathname = usePathname();
  const { toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-30 border-b border-line/60 bg-bg/78 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3 md:gap-6">
        <Link href="/" className="group inline-flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-2xl border border-line bg-panel text-primary transition group-hover:-rotate-6">
            <Laugh className="h-5 w-5" />
          </span>
          <div>
            <p className="display text-3xl leading-none text-fg">MemeForge</p>
            <p className="text-[10px] uppercase tracking-[0.22em] text-muted">Studio</p>
          </div>
        </Link>
        <nav className="flex flex-wrap items-center justify-end gap-2 sm:gap-3">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-xl border px-3 py-2 text-sm font-semibold transition",
                pathname === link.href
                  ? "border-primary/40 bg-primary/15 text-fg"
                  : "border-line bg-panel/45 text-muted hover:border-accent/45 hover:text-fg",
              )}
            >
              {link.label}
            </Link>
          ))}
          <button
            type="button"
            aria-label="Toggle color mode"
            className="theme-indicator inline-flex items-center gap-2 rounded-xl border border-line bg-panel/70 px-3 py-2.5 text-muted transition hover:text-fg"
            onClick={toggleTheme}
          >
            <SunMoon className="h-4 w-4" />
            <span className="text-xs font-semibold uppercase tracking-[0.08em]">
              <span className="theme-dark">Dark</span>
              <span className="theme-light">Light</span>
            </span>
          </button>
          <Link
            href="/editor"
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-black text-bg transition hover:brightness-105"
          >
            <Sparkles className="h-4 w-4" />
            Launch Studio
          </Link>
        </nav>
      </div>
    </header>
  );
}
