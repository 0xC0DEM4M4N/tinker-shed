import Link from "next/link";
import { toolGroups, siteConfig } from "@/lib/site";
import { LogoMark } from "./logo";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 font-mono text-[15px] font-semibold tracking-tight">
          <LogoMark />
          <span>
            tools<span className="text-accent">for</span>techies
          </span>
          <span className="sr-only">: {siteConfig.name} home</span>
        </Link>
        <nav aria-label="Tool categories" className="ml-auto hidden md:block">
          <ul className="flex items-center gap-1 text-sm">
            {toolGroups.map((g) => (
              <li key={g.id}>
                <a
                  href={`/#${g.id}`}
                  className="rounded-md px-3 py-2 text-muted transition-colors hover:bg-surface hover:text-foreground"
                >
                  {g.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto md:ml-0">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
