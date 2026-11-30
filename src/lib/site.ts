export const siteConfig = {
  name: "Tools for Techies",
  shortName: "Tools for Techies",
  url: "https://toolsfortechies.dev",
  description:
    "Free, open source tools by Hannah Redmond: VS Code extensions, Chrome extensions, Claude Code skills and small web tools for testing, PRs, Git and i18n.",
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
