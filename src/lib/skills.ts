// Reads ./skills at build time. Each skill is a folder with SKILL.md (required)
// and card.json (optional, controls how it shows on the site).
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import type { IconName } from "@/components/tool-icon";
import { zip } from "./zip";
import type { Tape } from "./tools";

export type Skill = {
  name: string;
  slug: string;
  title: string;
  category: string;
  order: number;
  summary: string;
  description: string;
  ask: string;
  slash: string;
  needs: string;
  safety: string;
  stamp: string;
  uses: string[];
  files: string[];
  body: string;
};

const SKILLS_DIR = path.join(process.cwd(), "skills");
const NAME_RE = /^[a-z0-9][a-z0-9-]*$/;

function walk(dir: string, base = dir): string[] {
  return readdirSync(dir, { withFileTypes: true })
    .filter((e) => !e.name.startsWith("."))
    .flatMap((e) => {
      const full = path.join(dir, e.name);
      return e.isDirectory() ? walk(full, base) : [path.relative(base, full).split(path.sep).join("/")];
    })
    .sort();
}

function frontmatter(text: string) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const out: Record<string, string> = {};
  if (!m) return out;
  for (const line of m[1].split(/\r?\n/)) {
    const k = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!k) continue;
    let v = k[2].trim();
    if (v.startsWith('"')) {
      try {
        v = JSON.parse(v);
      } catch {}
    } else if (v.startsWith("'") && v.endsWith("'")) v = v.slice(1, -1);
    out[k[1]] = v;
  }
  return out;
}

function load(): Skill[] {
  const list: Skill[] = [];
  for (const d of readdirSync(SKILLS_DIR, { withFileTypes: true })) {
    if (!d.isDirectory() || d.name.startsWith(".")) continue;
    if (!NAME_RE.test(d.name)) throw new Error(`skills/${d.name}: use lowercase letters, digits and hyphens`);
    const dir = path.join(SKILLS_DIR, d.name);
    const md = readFileSync(path.join(dir, "SKILL.md"), "utf8");
    const fm = frontmatter(md);
    if (fm.name !== d.name) throw new Error(`skills/${d.name}/SKILL.md: frontmatter name "${fm.name}" must match the folder`);
    if (!fm.description) throw new Error(`skills/${d.name}/SKILL.md: frontmatter needs a description`);
    let card: Record<string, unknown> = {};
    try {
      card = JSON.parse(readFileSync(path.join(dir, "card.json"), "utf8"));
    } catch (e) {
      if ((e as NodeJS.ErrnoException).code !== "ENOENT") throw new Error(`skills/${d.name}/card.json: ${(e as Error).message}`);
    }
    const str = (k: string, fallback = "") => (typeof card[k] === "string" ? (card[k] as string) : fallback);
    list.push({
      name: d.name,
      slug: d.name.replace(/^codemaman-/, ""),
      title: str("title", d.name),
      category: str("category", "More"),
      order: typeof card.order === "number" ? card.order : 999,
      summary: str("summary", fm.description),
      description: fm.description,
      ask: str("ask"),
      slash: str("slash", `/${d.name}`),
      needs: str("needs"),
      safety: str("safety"),
      stamp: str("stamp"),
      uses: Array.isArray(card.uses) ? (card.uses as string[]) : [],
      files: walk(dir).filter((f) => f !== "card.json"),
      body: md.replace(/^---[\s\S]*?---\s*/, ""),
    });
  }
  if (!list.length) throw new Error("No skills found in ./skills");
  return list.sort((a, b) => a.order - b.order || a.name.localeCompare(b.name));
}

export const skills = load();

export const skillFile = (name: string, file: string) => readFileSync(path.join(SKILLS_DIR, name, file));

export function skillZip(name?: string) {
  const chosen = name ? skills.filter((s) => s.name === name) : skills;
  return zip(chosen.flatMap((s) => s.files.map((f) => ({ name: `${s.name}/${f}`, data: skillFile(s.name, f) }))));
}

const icons: Record<string, IconName> = {
  "jira-to-pr": "ticket",
  "pr-description": "pen",
  "pr-screenshots": "camera",
  "pr-review": "review",
  "pr-address-comments": "reply",
  "pr-split": "scissors",
  "git-cleanup": "broom",
  "merge-conflicts": "merge",
  "git-recover": "lifebuoy",
};

const tapes: Record<string, Tape> = { Build: "pink", Review: "blue", Maintain: "yellow" };

export const skillIcon = (s: Skill): IconName => icons[s.slug] ?? "report";
export const skillTape = (s: Skill): Tape => tapes[s.category] ?? "blue";
export const getSkill = (slug: string) => skills.find((s) => s.slug === slug);
export const installAll = (base: string) => `curl -fsSL ${base}/install.sh | bash`;
export const installOne = (base: string, s: Skill) => `curl -fsSL ${base}/install.sh | bash -s -- ${s.name}`;
