import { siteConfig } from "@/lib/site";

const link = "inline-flex min-h-10 items-center underline decoration-border decoration-2 underline-offset-4 hover:decoration-current";

export function SiteFooter() {
  return (
    <footer className="mt-28 border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="max-w-md text-muted">
          Made by {siteConfig.author.name} ({siteConfig.author.alias}). Everything here is free and MIT licensed.
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-1">
          <li>
            <a href={siteConfig.author.github} className={link}>
              GitHub
            </a>
          </li>
          <li>
            <a href={siteConfig.author.cv} className={link}>
              CV
            </a>
          </li>
          <li>
            <a
              href={siteConfig.buyMeACoffee.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Buy me a coffee (opens in a new tab)"
              className={`${link} gap-1.5 font-semibold`}
            >
              <span aria-hidden="true">☕</span> Buy me a coffee
            </a>
          </li>
        </ul>
      </div>
      <p className="mx-auto max-w-6xl px-5 pb-8 text-sm text-muted sm:px-8">
        © {new Date().getFullYear()} {siteConfig.author.name}
      </p>
    </footer>
  );
}
