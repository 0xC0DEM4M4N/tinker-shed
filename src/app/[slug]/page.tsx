import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { Rich } from "@/components/rich";
import { Tape } from "@/components/tape";
import { ToolTile } from "@/components/tool-tile";
import { siteConfig } from "@/lib/site";
import { getTool, pagedTools, toolHref, tools, type Tool } from "@/lib/tools";

export const dynamicParams = false;

export function generateStaticParams() {
  return pagedTools.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const tool = getTool(slug);
  if (!tool) return {};
  const url = `/${tool.slug}/`;
  return {
    title: tool.name,
    description: tool.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      siteName: siteConfig.name,
      title: `${tool.name} · ${siteConfig.name}`,
      description: tool.description,
      images: [{ url: "/og.png", width: 1200, height: 630, alt: "Tools for Techies" }],
    },
    twitter: { card: "summary_large_image", title: tool.name, description: tool.description, images: ["/og.png"] },
  };
}

const btn =
  "inline-flex min-h-12 items-center rounded-lg px-5 font-semibold transition-[background-color,border-color] duration-150";

function UnicornPreview({ tool }: { tool: Tool }) {
  const c = Object.fromEntries(tool.swatches!.map((s) => [s.label, s.hex]));
  return (
    <figure className="mt-16">
      <svg
        role="img"
        aria-label="Code sample in the Unicorn theme: pink background, hot pink keywords and functions, blue strings and gold numbers"
        viewBox="0 0 640 200"
        className="w-full overflow-hidden rounded-xl border border-border shadow-sm"
        fontFamily="var(--font-jetbrains), monospace"
        fontSize="17"
      >
        <rect width="640" height="200" fill={c.Background} />
        <rect width="640" height="34" fill={c["Status bar"]} />
        {[20, 38, 56].map((x) => (
          <circle key={x} cx={x} cy="17" r="5" fill="#fff" fillOpacity="0.7" />
        ))}
        <text x="28" y="82" fill="#5b2a4a" xmlSpace="preserve">
          <tspan fill={c.Keywords}>const</tspan> sparkle = <tspan fill={c.Keywords}>async</tspan> (name) =&gt; {"{"}
        </text>
        <text x="28" y="114" fill="#5b2a4a" xmlSpace="preserve">
          {"  "}<tspan fill={c.Keywords}>const</tspan> horn = <tspan fill={c.Functions}>grow</tspan>(<tspan fill={c.Numbers}>42</tspan>);
        </text>
        <text x="28" y="146" fill="#5b2a4a" xmlSpace="preserve">
          {"  "}<tspan fill={c.Keywords}>return</tspan> <tspan fill={c.Strings}>{"`Hello, ${name}!`"}</tspan>;
        </text>
        <text x="28" y="178" fill="#5b2a4a">{"};"}</text>
      </svg>
      <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {tool.swatches!.map((s) => (
          <li key={s.label} className="flex items-center gap-3">
            <span className="size-8 shrink-0 rounded-md border border-border" style={{ background: s.hex }} />
            <span>
              {s.label} <code>{s.hex}</code>
            </span>
          </li>
        ))}
      </ul>
    </figure>
  );
}

export default async function ToolPage({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
  const tool = getTool(slug);
  if (!tool) notFound();

  const more = tools.filter((t) => t.group === tool.group && t.slug !== tool.slug && toolHref(t)).slice(0, 3);
  const facts = [tool.kind, tool.version && `version ${tool.version}`, tool.source && "MIT licence"].filter(Boolean).join(", ");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: tool.name,
    description: tool.description,
    applicationCategory: "DeveloperApplication",
    ...(tool.chromeStoreId ? { installUrl: `https://chromewebstore.google.com/detail/${tool.chromeStoreId}` } : {}),
    operatingSystem: tool.kind.startsWith("VS Code") ? "Visual Studio Code" : tool.kind.startsWith("Chrome") ? "Google Chrome" : "Any",
    ...(tool.version ? { softwareVersion: tool.version } : {}),
    url: `${siteConfig.url}/${tool.slug}/`,
    author: { "@type": "Person", name: siteConfig.author.name, url: siteConfig.author.github },
    ...(tool.source ? { license: "https://opensource.org/licenses/MIT" } : {}),
    isAccessibleForFree: true,
  };
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "All tools", item: `${siteConfig.url}/` },
      { "@type": "ListItem", position: 2, name: tool.name, item: `${siteConfig.url}/${tool.slug}/` },
    ],
  };

  return (
    <article className="mx-auto max-w-6xl px-5 sm:px-8">
      <JsonLd data={jsonLd} />
      <JsonLd data={breadcrumbs} />

      <nav aria-label="Breadcrumb" className="pt-8">
        <Link
          href={`/#${tool.group}`}
          className="inline-flex min-h-10 items-center text-muted underline decoration-border decoration-2 underline-offset-4 hover:text-foreground"
        >
          All tools
        </Link>
      </nav>

      <header className="flex flex-col gap-10 pt-8 md:flex-row md:items-center md:gap-14">
        <ToolTile tool={tool} size="lg" />
        <div>
          <h1 className="text-[clamp(2rem,5vw,3.5rem)] leading-tight">
            <Tape colour={tool.tape} tilt={-1.5}>
              {tool.name}
            </Tape>
          </h1>
          <p className="mt-6 max-w-[34rem] text-xl leading-relaxed">{tool.line}</p>
          <p className="mt-2 text-muted">{facts}.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {tool.marketplaceId && (
              <>
                <a href={`vscode:extension/${tool.marketplaceId}`} className={`${btn} bg-foreground text-background hover:bg-blue hover:text-white`}>
                  Install in VS Code
                </a>
                <a
                  href={`https://marketplace.visualstudio.com/items?itemName=${tool.marketplaceId}`}
                  className={`${btn} border-2 border-foreground hover:bg-sheet`}
                >
                  View on the Marketplace
                </a>
              </>
            )}
            {tool.chromeStoreId && (
              <a
                href={`https://chromewebstore.google.com/detail/${tool.chromeStoreId}`}
                className={`${btn} bg-foreground text-background hover:bg-blue hover:text-white`}
              >
                Add to Chrome
              </a>
            )}
            {tool.source && (
              <a
                href={tool.source}
                className={`${btn} ${tool.marketplaceId || tool.chromeStoreId ? "text-muted underline decoration-2 underline-offset-4 hover:text-foreground" : "bg-foreground text-background hover:bg-blue hover:text-white"}`}
              >
                {tool.source === siteConfig.author.github ? "CodeMaman on GitHub" : "Source on GitHub"}
              </a>
            )}
          </div>
        </div>
      </header>

      {tool.swatches && <UnicornPreview tool={tool} />}

      {tool.shots && (
        <div className={`mt-16 grid items-start gap-8 ${
            tool.shots.length > 1
              ? "md:grid-cols-[2fr_1fr]"
              : tool.shots[0].width > tool.shots[0].height
                ? "max-w-4xl"
                : "max-w-md"
          }`}>
          {tool.shots.map((s) => (
            <figure key={s.src}>
              <Image
                src={s.src}
                alt={s.alt}
                width={s.width}
                height={s.height}
                sizes="(min-width: 768px) 60vw, 100vw"
                className="w-full rounded-xl border border-border shadow-sm"
              />
              <figcaption className="mt-3 text-muted">{s.caption}</figcaption>
            </figure>
          ))}
        </div>
      )}

      <div className={`mt-20 grid gap-16 ${tool.features && tool.steps ? "lg:grid-cols-2" : "max-w-3xl"}`}>
        {tool.features && (
          <section aria-labelledby="what">
            <h2 id="what" className="border-b-2 border-foreground pb-3 text-2xl font-bold tracking-[-0.02em]">
              What it does
            </h2>
            <dl className="divide-y divide-border">
              {tool.features.map(([k, v]) => (
                <div key={k} className="py-4">
                  <dt className="font-semibold">{k}</dt>
                  <dd className="mt-1 text-muted">
                    <Rich text={v} />
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {tool.steps && (
          <section aria-labelledby="how">
            <h2 id="how" className="border-b-2 border-foreground pb-3 text-2xl font-bold tracking-[-0.02em]">
              How to use it
            </h2>
            <ol className="divide-y divide-border">
              {tool.steps.map((s, i) => (
                <li key={s} className="flex gap-5 py-4">
                  <span aria-hidden="true" className="w-6 shrink-0 text-2xl font-bold leading-none text-muted [font-stretch:78%]">
                    {i + 1}
                  </span>
                  <span>
                    <Rich text={s} />
                  </span>
                </li>
              ))}
            </ol>
          </section>
        )}
      </div>

      {tool.table && (
        <section aria-labelledby="settings" className="mt-20">
          <h2 id="settings" className="border-b-2 border-foreground pb-3 text-2xl font-bold tracking-[-0.02em]">
            {tool.table.caption}
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[32rem] text-left">
              <thead className="text-muted">
                <tr className="border-b border-border">
                  {tool.table.head.map((h) => (
                    <th key={h} scope="col" className="py-3 pr-6 font-medium">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {tool.table.rows.map((r) => (
                  <tr key={r[0]}>
                    {r.map((cell, i) => (
                      <td key={i} className="py-3 pr-6 align-top">
                        <Rich text={cell} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {tool.table.note && (
            <p className="mt-4 text-muted">
              <Rich text={tool.table.note} />
            </p>
          )}
        </section>
      )}

      {more.length > 0 && (
        <section aria-labelledby="more" className="mt-24">
          <h2 id="more" className="border-b-2 border-foreground pb-3 text-2xl font-bold tracking-[-0.02em]">
            More tools like this
          </h2>
          <ul className="grid gap-x-10 sm:grid-cols-3">
            {more.map((t) => (
              <li key={t.slug} className="group relative flex items-center gap-4 border-b border-border py-5">
                <ToolTile tool={t} />
                <a
                  href={toolHref(t)}
                  className="font-semibold underline decoration-transparent decoration-2 underline-offset-4 group-hover:decoration-current after:absolute after:inset-0"
                >
                  {t.name}
                  {t.externalUrl && <span className="sr-only"> on the Visual Studio Marketplace</span>}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
