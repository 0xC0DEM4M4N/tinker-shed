import Link from "next/link";
import { groups } from "@/lib/tools";
import { LogoMark } from "./logo";
import { ThemeToggle } from "./theme-toggle";

const navLabel = { editor: "Editor", browser: "Browser", web: "Web & CLI" } as const;

export function SiteHeader() {
  return (
    <header className="border-b border-border">
      <div className="mx-auto flex min-h-16 max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-5 py-3 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5 rounded-md" aria-label="Tools for Techies home">
          <LogoMark className="size-9" />
          <span className="text-xl font-bold tracking-[-0.01em] [font-stretch:80%]">tools for techies</span>
        </Link>
        <nav aria-label="Tool categories" className="order-last w-full sm:order-none sm:ml-auto sm:w-auto">
          <ul className="flex flex-wrap gap-1 text-[15px]">
            {groups.map((g) => (
              <li key={g.id}>
                <a
                  href={`/#${g.id}`}
                  className="inline-flex min-h-10 items-center rounded-md px-3 text-muted hover:bg-sheet hover:text-foreground"
                >
                  {navLabel[g.id]}
                </a>
              </li>
            ))}
            <li>
              <Link
                href="/#skills"
                className="inline-flex min-h-10 items-center rounded-md px-3 text-muted hover:bg-sheet hover:text-foreground"
              >
                Skills
              </Link>
            </li>
          </ul>
        </nav>
        <div className="ml-auto sm:ml-0">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
