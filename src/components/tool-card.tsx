import type { Tool } from "@/lib/site";

export function ToolCard({ tool }: { tool: Tool }) {
  const soon = tool.status === "soon";
  const external = tool.href && !tool.href.includes("toolsfortechies.dev");

  return (
    <li className="group relative flex flex-col rounded-2xl border border-border bg-surface p-6 transition-[border-color,transform] duration-200 has-[a:hover]:-translate-y-0.5 has-[a:hover]:border-accent has-[a:focus-visible]:border-accent">
      <div className="flex items-center gap-2 font-mono text-xs text-muted">
        <span>{tool.kind}</span>
        {tool.status === "new" && (
          <span className="rounded-full bg-signal-soft px-2 py-0.5 font-medium text-signal">New</span>
        )}
        {soon && (
          <span className="rounded-full border border-border px-2 py-0.5 font-medium">Coming soon</span>
        )}
      </div>
      <h3 className="mt-3 text-lg font-semibold leading-snug tracking-tight">
        {tool.href ? (
          <a
            href={tool.href}
            className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none"
          >
            {tool.name}
            {external && <span className="sr-only"> (external site)</span>}
          </a>
        ) : (
          tool.name
        )}
      </h3>
      <p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted">{tool.description}</p>
      <div className="mt-5 flex items-end justify-between gap-3">
        <ul className="flex flex-wrap gap-1.5" aria-label="Tags">
          {tool.tags.map((t) => (
            <li key={t} className="rounded-md bg-accent-soft px-2 py-1 font-mono text-[11px] text-foreground">
              {t}
            </li>
          ))}
        </ul>
        {tool.href && (
          <span
            aria-hidden="true"
            className="font-mono text-sm text-accent transition-transform group-has-[a:hover]:translate-x-0.5"
          >
            →
          </span>
        )}
      </div>
    </li>
  );
}
