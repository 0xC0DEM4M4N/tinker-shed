import { siteConfig, toolGroups } from "@/lib/site";
import { LogoMark } from "./logo";

const linkClass =
  "inline-flex min-h-8 items-center text-muted underline-offset-4 transition-colors hover:text-foreground hover:underline";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-24 border-t border-border bg-surface">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="flex items-center gap-2.5 font-mono text-[15px] font-semibold">
            <LogoMark className="size-7" />
            {siteConfig.name}
          </p>
          <p className="mt-3 max-w-sm text-sm text-muted">
            {siteConfig.tagline} Free, open source and MIT licensed.
          </p>
        </div>
        <nav aria-label="Footer: tools">
          <h2 className="font-mono text-xs uppercase tracking-widest text-muted">Tools</h2>
          <ul className="mt-3 space-y-1 text-sm">
            {toolGroups.map((g) => (
              <li key={g.id}>
                <a href={`/#${g.id}`} className={linkClass}>
                  {g.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Footer: about">
          <h2 className="font-mono text-xs uppercase tracking-widest text-muted">About</h2>
          <ul className="mt-3 space-y-1 text-sm">
            <li>
              <a href={siteConfig.author.github} className={linkClass}>
                GitHub
              </a>
            </li>
            <li>
              <a href={siteConfig.author.cv} className={linkClass}>
                Hannah&apos;s CV
              </a>
            </li>
            <li>
              <a
                href={siteConfig.buyMeACoffee.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Buy me a coffee (opens in a new tab)"
                className={`${linkClass} gap-1.5 font-medium text-foreground`}
              >
                <span aria-hidden="true">☕</span> Buy me a coffee
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs text-muted sm:px-6">
          © {year} {siteConfig.author.name} ({siteConfig.author.alias}) · MIT licensed
        </p>
      </div>
    </footer>
  );
}
