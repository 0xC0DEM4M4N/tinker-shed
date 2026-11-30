import Image from "next/image";
import { JsonLd } from "@/components/json-ld";
import { Tape } from "@/components/tape";
import { ToolIcon, type IconName } from "@/components/tool-icon";
import { ToolTile } from "@/components/tool-tile";
import { CopyCommand } from "@/components/copy-command";
import { SkillTile } from "@/components/skill-tile";
import { installAll, skills } from "@/lib/skills";
import { siteConfig } from "@/lib/site";
import { groups, toolHref, tools, type Tool } from "@/lib/tools";

const tileBg = { pink: "bg-tile-pink", blue: "bg-tile-blue", yellow: "bg-sheet" } as const;

// Tools hanging on the pegboard around the portrait.
const hung: { icon: IconName; pos: string; tilt: number; hideSm?: boolean }[] = [
  { icon: "key", pos: "left-[4%] top-[6%]", tilt: -8 },
  { icon: "regression", pos: "right-[4%] top-[2%]", tilt: 7 },
  { icon: "coins", pos: "left-[0%] top-[44%]", tilt: 5, hideSm: true },
  { icon: "scissors", pos: "right-[0%] top-[40%]", tilt: -6, hideSm: true },
  { icon: "horn", pos: "left-[10%] bottom-[0%]", tilt: -4 },
  { icon: "diff", pos: "right-[10%] bottom-[2%]", tilt: 6 },
];

function ToolRow({ tool }: { tool: Tool }) {
  const href = toolHref(tool);
  const external = Boolean(tool.externalUrl);
  const soon = tool.status === "soon";

  return (
    <li className="group relative flex gap-5 py-5">
      <ToolTile tool={tool} />
      <div className="min-w-0">
        <h3 className="text-xl font-semibold leading-tight tracking-[-0.01em]">
          {href ? (
            <a
              href={href}
              className="underline decoration-transparent decoration-2 underline-offset-4 group-hover:decoration-current after:absolute after:inset-0"
            >
              {tool.name}
              {external && <span className="sr-only"> on the Visual Studio Marketplace</span>}
            </a>
          ) : (
            tool.name
          )}
          {tool.status === "new" && (
            <Tape colour="yellow" tilt={-3} className="ml-2 align-[0.15em] text-[11px]">
              New
            </Tape>
          )}
        </h3>
        <p className="mt-1 text-muted">{tool.line}</p>
        <p className="mt-1.5 text-sm text-muted">
          {soon ? "Coming soon" : external ? `${tool.kind}, on the Marketplace` : tool.kind}
        </p>
      </div>
    </li>
  );
}

export default function Home() {
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${siteConfig.name} tools`,
    itemListElement: tools
      .filter((t) => toolHref(t))
      .map((t) => ({ name: t.name, url: t.externalUrl ?? `${siteConfig.url}/${t.slug}/` }))
      .concat(skills.map((s) => ({ name: s.title, url: `${siteConfig.url}/skills/${s.slug}/` })))
      .map((x, i) => ({ "@type": "ListItem", position: i + 1, ...x })),
  };

  return (
    <>
      <JsonLd data={itemList} />

      <section aria-labelledby="hero-title" className="pegboard relative overflow-hidden border-b-4 border-foreground">
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-14 sm:px-8 md:grid-cols-[1.15fr_1fr] md:pb-20 md:pt-20">
          <div className="relative z-10">
            <h1 id="hero-title" className="whitespace-nowrap text-[clamp(2.6rem,7.4vw,5.25rem)] leading-none">
              <Tape colour="pink" tilt={-2.5}>
                Free tools
              </Tape>
              <br />
              <Tape colour="blue" tilt={1.5} className="ml-[0.6em] mt-[0.18em]">
                for techies
              </Tape>
            </h1>
            <p className="mt-10 max-w-[34rem] rounded-xl bg-sheet/90 p-5 text-xl leading-relaxed shadow-sm">
              VS Code extensions, Chrome extensions, Claude Code skills and small web tools I&apos;ve built for
              testing, pull requests, Git and translation work. All free and open source.
            </p>
          </div>

          <div className="relative mx-auto h-[340px] w-full max-w-[360px] sm:h-[460px] sm:max-w-[500px]">
            {hung.map((h, i) => {
              const tape = tools.find((t) => t.icon === h.icon)?.tape ?? "yellow";
              return (
                <div
                  key={h.icon}
                  aria-hidden="true"
                  className={`hang absolute ${h.pos} ${h.hideSm ? "hidden sm:block" : ""}`}
                  style={{ ["--tilt" as string]: `${h.tilt}deg`, animationDelay: `${150 + i * 90}ms` }}
                >
                  <span className="peg" />
                  <div className={`grid size-20 place-items-center rounded-2xl border-2 border-foreground shadow-[0_6px_0_rgb(0_0_0/0.18)] sm:size-24 ${tileBg[tape]}`}>
                    <ToolIcon name={h.icon} className="size-12 sm:size-14" />
                  </div>
                </div>
              );
            })}

            <figure
              className="hang absolute left-1/2 top-[42%] z-10 -translate-x-1/2 -translate-y-1/2 text-center"
              style={{ ["--tilt" as string]: "3deg", animationDelay: "60ms" }}
            >
              <span className="peg" />
              <Image
                src="/images/codemaman.webp"
                alt="Illustration of CodeMaman: long brown hair, round glasses, pink top"
                width={360}
                height={360}
                priority
                className="mx-auto size-32 rounded-full border-4 border-foreground bg-sheet shadow-[0_8px_0_rgb(0_0_0/0.18)] sm:size-44"
              />
              <figcaption className="mt-3 inline-block rounded-md bg-sheet px-3 py-1.5 text-sm leading-snug shadow-sm">
                From the keyboard of <span className="font-semibold">CodeMaman</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {groups.map((g) => {
        const list = tools.filter((t) => t.group === g.id);
        return (
          <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className="mx-auto max-w-6xl px-5 pt-16 sm:px-8">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b-2 border-foreground pb-3">
              <h2 id={`${g.id}-title`} className="text-3xl font-bold tracking-[-0.02em]">
                {g.title}
              </h2>
              <p className="text-muted">{g.blurb}</p>
            </div>
            <ul className="grid gap-x-12 md:grid-cols-2 [&>li]:border-b [&>li]:border-border">
              {list.map((t) => (
                <ToolRow key={t.slug} tool={t} />
              ))}
            </ul>
          </section>
        );
      })}

      <section id="skills" aria-labelledby="skills-title" className="mx-auto max-w-6xl px-5 pt-16 sm:px-8">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b-2 border-foreground pb-3">
          <h2 id="skills-title" className="text-3xl font-bold tracking-[-0.02em]">
            In Claude Code
          </h2>
          <p className="text-muted">Skills for the Jira, GitHub and pull request loop.</p>
        </div>
        <div className="mt-6 max-w-2xl">
          <p className="mb-3">Install all {skills.length} into <code>~/.claude/skills</code>:</p>
          <CopyCommand command={installAll(siteConfig.url)} label="install command for all skills" />
          <p className="mt-3 text-sm text-muted">
            Or{" "}
            <a href="/zips/all-skills.zip" className="underline decoration-2 underline-offset-4 hover:text-foreground">
              download them all as a zip
            </a>
            . Each skill&apos;s page has its own install command.
          </p>
        </div>
        <ul className="mt-4 grid gap-x-12 md:grid-cols-2 [&>li]:border-b [&>li]:border-border">
          {skills.map((s) => (
            <li key={s.name} className="group relative flex gap-5 py-5">
              <SkillTile skill={s} />
              <div className="min-w-0">
                <h3 className="text-xl font-semibold leading-tight tracking-[-0.01em]">
                  <a
                    href={`/skills/${s.slug}/`}
                    className="underline decoration-transparent decoration-2 underline-offset-4 group-hover:decoration-current after:absolute after:inset-0"
                  >
                    {s.title}
                  </a>
                </h3>
                <p className="mt-1 text-muted">{s.summary}</p>
                <p className="mt-1.5 font-mono text-[13px] text-muted">{s.slash.split(" ")[0]}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
