import { JsonLd } from "@/components/json-ld";
import { ToolCard } from "@/components/tool-card";
import { availableToolCount, siteConfig, toolGroups } from "@/lib/site";

export default function Home() {
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${siteConfig.name} developer tools`,
    itemListElement: toolGroups
      .flatMap((g) => g.tools)
      .filter((t) => t.href)
      .map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, url: t.href })),
  };

  return (
    <>
      <JsonLd data={itemList} />

      <section aria-labelledby="hero-title" className="relative overflow-hidden border-b border-border">
        <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
        <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-20 sm:px-6 sm:pt-28">
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-muted">
            <span className="size-1.5 rounded-full bg-signal" aria-hidden="true" />
            {availableToolCount} tools · free · open source
          </p>
          <h1 id="hero-title" className="mt-6 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-6xl">
            Small, sharp tools for people who <span className="text-accent">build things</span>.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            VS Code extensions, themes, Chrome extensions and browser-based utilities for testing, Git, auth and
            i18n. No bloat, no telemetry, MIT licensed.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#vscode"
              className="inline-flex min-h-11 items-center rounded-xl bg-accent px-5 font-medium text-accent-foreground transition-opacity hover:opacity-90"
            >
              Browse the tools
            </a>
            <a
              href={siteConfig.author.github}
              className="inline-flex min-h-11 items-center rounded-xl border border-border bg-surface px-5 font-medium transition-colors hover:border-foreground"
            >
              View on GitHub
            </a>
          </div>

          <div
            aria-hidden="true"
            className="mt-14 hidden max-w-xl rounded-xl border border-border bg-surface p-4 font-mono text-[13px] leading-6 shadow-sm sm:block"
          >
            <p className="text-muted">
              <span className="text-signal">~</span> $ ls ./toolbox
            </p>
            <p>
              {toolGroups.map((g) => (
                <span key={g.id} className="mr-4">
                  {g.id}/
                </span>
              ))}
            </p>
            <p className="text-muted">
              <span className="text-signal">~</span> $ <span className="animate-pulse">▍</span>
            </p>
          </div>
        </div>
      </section>

      {toolGroups.map((group) => (
        <section
          key={group.id}
          id={group.id}
          aria-labelledby={`${group.id}-title`}
          className="mx-auto max-w-6xl px-4 pt-20 sm:px-6"
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-accent">./{group.id}</p>
              <h2 id={`${group.id}-title`} className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                {group.title}
              </h2>
            </div>
            <p className="max-w-md text-muted sm:text-right">{group.intro}</p>
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {group.tools.map((tool) => (
              <ToolCard key={tool.name} tool={tool} />
            ))}
          </ul>
        </section>
      ))}

      <section aria-labelledby="about-title" className="mx-auto max-w-6xl px-4 pt-24 sm:px-6">
        <div className="rounded-3xl border border-border bg-surface p-8 sm:p-12">
          <h2 id="about-title" className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Built by a developer, for developers
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted">
            I&apos;m {siteConfig.author.name}, also known as {siteConfig.author.alias}. These are the tools I build and
            maintain. They&apos;re free and open source, so use them, fork them and tell me what&apos;s missing.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={siteConfig.author.github}
              className="inline-flex min-h-11 items-center rounded-xl bg-accent px-5 font-medium text-accent-foreground transition-opacity hover:opacity-90"
            >
              Follow on GitHub
            </a>
            <a
              href={siteConfig.author.cv}
              className="inline-flex min-h-11 items-center rounded-xl border border-border px-5 font-medium transition-colors hover:border-foreground"
            >
              Read Hannah&apos;s CV
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
