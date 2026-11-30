import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CopyCommand } from "@/components/copy-command";
import { JsonLd } from "@/components/json-ld";
import { SkillTile } from "@/components/skill-tile";
import { Tape } from "@/components/tape";
import { siteConfig } from "@/lib/site";
import { getSkill, installOne, skills, skillTape } from "@/lib/skills";

export const dynamicParams = false;

export function generateStaticParams() {
  return skills.map((s) => ({ slug: s.slug }));
}

function metaDescription(summary: string) {
  const text = `${summary} A free Claude Code skill by CodeMaman.`;
  return text.length > 160 ? `${text.slice(0, 157).trimEnd()}…` : text;
}

export async function generateMetadata({ params }: PageProps<"/skills/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getSkill(slug);
  if (!s) return {};
  const url = `/skills/${s.slug}/`;
  const description = metaDescription(s.summary);
  return {
    title: `${s.title}: a Claude Code skill`,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      siteName: siteConfig.name,
      title: `${s.title} · Claude Code skill`,
      description,
      images: [{ url: "/og.png", width: 1200, height: 630, alt: "Tools for Techies" }],
    },
    twitter: { card: "summary_large_image", title: s.title, description, images: ["/og.png"] },
  };
}

const h2 = "border-b-2 border-foreground pb-3 text-2xl font-bold tracking-[-0.02em]";

export default async function SkillPage({ params }: PageProps<"/skills/[slug]">) {
  const { slug } = await params;
  const s = getSkill(slug);
  if (!s) notFound();

  const more = skills.filter((x) => x.category === s.category && x.slug !== s.slug).slice(0, 3);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: s.title,
    description: s.description,
    programmingLanguage: "Markdown",
    runtimePlatform: "Claude Code",
    url: `${siteConfig.url}/skills/${s.slug}/`,
    author: { "@type": "Person", name: siteConfig.author.name, url: siteConfig.author.github },
    license: "https://opensource.org/licenses/MIT",
  };

  return (
    <article className="mx-auto max-w-6xl px-5 sm:px-8">
      <JsonLd data={jsonLd} />

      <nav aria-label="Breadcrumb" className="pt-8">
        <Link
          href="/#skills"
          className="inline-flex min-h-10 items-center text-muted underline decoration-border decoration-2 underline-offset-4 hover:text-foreground"
        >
          All skills
        </Link>
      </nav>

      <header className="flex flex-col gap-10 pt-8 md:flex-row md:items-center md:gap-14">
        <SkillTile skill={s} size="lg" />
        <div className="min-w-0">
          <h1 className="text-[clamp(2rem,5vw,3.5rem)] leading-tight">
            <Tape colour={skillTape(s)} tilt={-1.5}>
              {s.title}
            </Tape>
          </h1>
          <p className="mt-6 max-w-[34rem] text-xl leading-relaxed">{s.summary}</p>
          <p className="mt-2 text-muted">
            Claude Code skill <code>{s.name}</code>
            {s.uses.length > 0 && <>, works with {s.uses.join(", ").replace(/, ([^,]*)$/, " and $1")}</>}.
          </p>
          {s.stamp && (
            <p className="mt-6 text-[15px]">
              <Tape colour="yellow" tilt={2}>
                {s.stamp}
              </Tape>
            </p>
          )}
        </div>
      </header>

      <div className="mt-16 grid gap-16 lg:grid-cols-[1.2fr_1fr]">
        <section aria-labelledby="install" className="min-w-0">
          <h2 id="install" className={h2}>
            Install it
          </h2>
          <p className="mb-3 mt-5">Copies the skill into <code>~/.claude/skills</code>:</p>
          <CopyCommand command={installOne(siteConfig.url, s)} label={`install command for ${s.title}`} />
          <p className="mt-4 text-muted">
            Or{" "}
            <a href={`/zips/${s.name}.zip`} className="underline decoration-2 underline-offset-4 hover:text-foreground">
              download the zip
            </a>{" "}
            and unzip it into <code>~/.claude/skills</code>. Restart Claude Code afterwards.
          </p>

          <h2 id="try" className={`${h2} mt-14`}>
            Try it
          </h2>
          <dl className="divide-y divide-border">
            {s.ask && (
              <div className="py-4">
                <dt className="font-semibold">Ask Claude</dt>
                <dd className="mt-1 text-lg">&ldquo;{s.ask}&rdquo;</dd>
              </div>
            )}
            <div className="py-4">
              <dt className="font-semibold">Or run</dt>
              <dd className="mt-1">
                <code>{s.slash}</code>
              </dd>
            </div>
          </dl>
        </section>

        <section aria-labelledby="before" className="min-w-0">
          <h2 id="before" className={h2}>
            Before you start
          </h2>
          <dl className="divide-y divide-border">
            {s.needs && (
              <div className="py-4">
                <dt className="font-semibold">You&apos;ll need</dt>
                <dd className="mt-1 text-muted">{s.needs}</dd>
              </div>
            )}
            {s.safety && (
              <div className="py-4">
                <dt className="font-semibold">What it won&apos;t do without you</dt>
                <dd className="mt-1 text-muted">{s.safety}</dd>
              </div>
            )}
          </dl>
        </section>
      </div>

      <section aria-labelledby="source" className="mt-16">
        <details className="group rounded-xl border-2 border-foreground bg-sheet">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 font-semibold">
            <span id="source">Read the SKILL.md</span>
            <span aria-hidden="true" className="text-2xl leading-none transition-transform group-open:rotate-45">
              +
            </span>
          </summary>
          <div className="border-t border-border px-5 pb-5">
            <pre className="mt-4 max-h-[32rem] overflow-auto whitespace-pre-wrap font-mono text-[13px] leading-6">
              {s.body}
            </pre>
            <a
              href={`/skill-files/${s.name}/SKILL.md`}
              className="mt-4 inline-flex min-h-10 items-center underline decoration-2 underline-offset-4"
            >
              Open the raw file
            </a>
          </div>
        </details>
      </section>

      {more.length > 0 && (
        <section aria-labelledby="more" className="mt-24">
          <h2 id="more" className={h2}>
            More skills like this
          </h2>
          <ul className="grid gap-x-10 sm:grid-cols-3">
            {more.map((x) => (
              <li key={x.slug} className="group relative flex items-center gap-4 border-b border-border py-5">
                <SkillTile skill={x} />
                <a
                  href={`/skills/${x.slug}/`}
                  className="font-semibold underline decoration-transparent decoration-2 underline-offset-4 group-hover:decoration-current after:absolute after:inset-0"
                >
                  {x.title}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
