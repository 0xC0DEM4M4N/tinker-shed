import type { IconName } from "@/components/tool-icon";
import data from "@/generated/skills.json";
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

export const skills = data as Skill[];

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
