export const siteConfig = {
  name: "Tools for Techies",
  shortName: "Tools for Techies",
  url: "https://toolsfortechies.dev",
  tagline: "Small, sharp tools for people who build things.",
  description:
    "Free, open source developer tools by Hannah Redmond: VS Code extensions, themes, Chrome extensions and browser-based utilities for testing, Git and i18n.",
  author: {
    name: "Hannah Redmond",
    alias: "Code Maman",
    github: "https://github.com/hmredmond",
    cv: "https://hmredmond.github.io/cv/",
  },
  buyMeACoffee: {
    url: "https://buymeacoffee.com/hmr0001j",
    id: "hmr0001j",
  },
} as const;

export function isProductionSite() {
  // Cloudflare Pages sets CF_PAGES_BRANCH; Vercel sets VERCEL_ENV.
  // Anything else must opt in with SITE_ENV=production, so previews stay noindex.
  if (process.env.SITE_ENV) return process.env.SITE_ENV === "production";
  if (process.env.CF_PAGES_BRANCH) return process.env.CF_PAGES_BRANCH === "main";
  if (process.env.VERCEL_ENV) return process.env.VERCEL_ENV === "production";
  return false;
}

export type Tool = {
  name: string;
  description: string;
  tags: string[];
  href?: string;
  kind: string;
  status?: "new" | "soon";
};

export type ToolGroup = {
  id: string;
  label: string;
  title: string;
  intro: string;
  tools: Tool[];
};

export const toolGroups: ToolGroup[] = [
  {
    id: "vscode",
    label: "VS Code",
    title: "VS Code extensions",
    intro: "Testing, auth, cost tracking and everyday shortcuts, right inside your editor.",
    tools: [
      {
        name: "Visual Regression Testing with Playwright",
        description:
          "Runs Playwright visual regression tests against a main-branch baseline with zero config, smart branch switching and interactive HTML reports.",
        tags: ["Testing", "Playwright"],
        kind: "VS Code extension",
        href: "https://dev-garden.pages.dev/visual-regression-testing/",
      },
      {
        name: "OAuth Token Generator",
        description:
          "Generate OAuth tokens for GitHub, Azure and Google across multiple environments, with secure storage and one-click copy.",
        tags: ["Auth", "APIs"],
        kind: "VS Code extension",
        href: "https://dev-garden.pages.dev/oauth-token-generator/",
      },
      {
        name: "Claude AI Cost Tracker",
        description:
          "Track Claude Code spend in real time with daily and weekly views, model usage breakdowns, cost alerts and ROI metrics.",
        tags: ["AI", "Analytics"],
        kind: "VS Code extension",
        href: "https://dev-garden.pages.dev/claude-ai-cost-tracker/",
      },
      {
        name: "Status Bar Command Tasks",
        description:
          "Put your most-used commands and scripts one click away with customisable task buttons in the status bar.",
        tags: ["Productivity"],
        kind: "VS Code extension",
        href: "https://marketplace.visualstudio.com/items?itemName=HannahRedmond.status-bar-command-tasks",
      },
    ],
  },
  {
    id: "themes",
    label: "Themes",
    title: "VS Code themes",
    intro: "Colour schemes made for long sessions, from playful to calm.",
    tools: [
      {
        name: "Unicorn Theme",
        description:
          "Soft pinks, purples and blues with brighter hot pink, purple and blue accents where your eyes need them.",
        tags: ["Theme", "Pastel"],
        kind: "VS Code theme",
        href: "https://dev-garden.pages.dev/unicorn-theme/",
      },
      {
        name: "Dev Garden Theme",
        description: "Earthy greens and soft browns, tuned for long, focused coding sessions.",
        tags: ["Theme", "Nature"],
        kind: "VS Code theme",
        href: "https://marketplace.visualstudio.com/items?itemName=CodeMaman.vscode-theme-dev-garden",
      },
    ],
  },
  {
    id: "browser",
    label: "Browser",
    title: "Chrome extensions",
    intro: "QA helpers that live in your browser toolbar.",
    tools: [
      {
        name: "Auto Form Fill",
        description:
          "Fill forms instantly from saved profiles. Built for QA, development and any repetitive data entry.",
        tags: ["Productivity", "QA"],
        kind: "Chrome extension",
        status: "new",
        href: "https://dev-garden.pages.dev/auto-form-fill/",
      },
      {
        name: "URL Journey Saver",
        description:
          "Record a sequence of URLs as a test journey, then replay it for testing, documentation or bug reproduction.",
        tags: ["QA", "Testing"],
        kind: "Chrome extension",
        status: "new",
        href: "https://dev-garden.pages.dev/url-journey-saver/",
      },
      {
        name: "Translation Manager",
        description:
          "Edit and export translation changes straight from the UI, so non-technical teammates never have to touch JSON.",
        tags: ["Localisation"],
        kind: "Chrome extension",
        status: "soon",
      },
    ],
  },
  {
    id: "web-tools",
    label: "Web tools",
    title: "Web tools for Git, DevOps and i18n",
    intro: "Standalone utilities that run in the browser. Nothing to install.",
    tools: [
      {
        name: "Browser Memory Heap Analysis",
        description:
          "Analyse JavaScript heap memory, detect leaks and track allocations to find what's slowing your app down.",
        tags: ["DevTools", "Performance"],
        kind: "Web tool",
        status: "new",
        href: "https://dev-garden.pages.dev/browser-memory-heap/",
      },
      {
        name: "Git Repo Status Reports",
        description:
          "Generate repository reports with branch analysis, commit history, contributor stats and change summaries.",
        tags: ["Git"],
        kind: "Web tool",
        href: "https://dev-garden.pages.dev/git-pr-review-status-summary/",
      },
      {
        name: "Compare i18n Translation Files",
        description:
          "Compare JSON translation files side by side, spot missing keys and see coverage at a glance.",
        tags: ["Localisation", "JSON"],
        kind: "Web tool",
        status: "new",
        href: "https://dev-garden.pages.dev/compare-i18n-translation-files/",
      },
      {
        name: "Claude Code Tracking Report",
        description:
          "Turn Claude Code usage into a report covering costs, models, ROI and usage patterns.",
        tags: ["AI", "Analytics"],
        kind: "Web tool",
        status: "new",
        href: "https://dev-garden.pages.dev/claude-code-tracking-report/",
      },
    ],
  },
];

export const availableToolCount = toolGroups
  .flatMap((g) => g.tools)
  .filter((t) => t.status !== "soon").length;
