# toolsfortechies.dev

Landing page for CodeMaman's free, open source developer tools: VS Code extensions, themes, Chrome extensions, Claude Code skills and web tools.

Next.js (App Router, TypeScript) + Tailwind CSS v4, built as a static export.

## Develop

```bash
npm install
npm run dev
```

## Add or edit a tool

Everything lives in `src/lib/tools.ts`. Each tool gets a home-page row and, unless it has `externalUrl` or `status: "soon"`, its own page at `/<slug>/` (same URLs dev-garden used). Pick an `icon` from `src/components/tool-icon.tsx` and a `tape` colour. Screenshots go in `public/images/` and are listed under `shots`.

## Claude Code skills

Skills live in `skills/<name>/` (moved over from Shipyard): `SKILL.md` plus an optional `card.json` for the title, summary, "Try it" prompts, needs and safety notes. `npm run build` (and `npm run dev`) first runs `scripts/build-skills.mjs`, which:

- copies each skill to `/skills/<name>/` for the installer
- builds `/zips/<name>.zip` and `/zips/all-skills.zip`
- writes `/install.sh` (`curl -fsSL https://toolsfortechies.dev/install.sh | bash`)
- writes `src/generated/skills.json`, which the home page and `/skills/<slug>/` pages read

Those outputs are git-ignored. To add a skill, drop a folder into `skills/` and push. Set `SKILLS_BASE_URL` if the site is served from another address.

## Deploy (Cloudflare Pages)

- Build command: `npm run build`
- Output directory: `out`
- Production branch: `main`

Indexing is automatic: builds on `main` are indexable, preview branches get `noindex` and a disallow-all `robots.txt`. On another host, set `SITE_ENV=production` for the production build.

## After launch

- Verify the domain in Google Search Console and submit `https://toolsfortechies.dev/sitemap.xml`.
- Check the Buy Me a Coffee widget appears bottom-right on the live site.
- If you change the brand colours, regenerate `public/og.png` and `public/apple-icon.png`.
- Point the old dev-garden.pages.dev pages at the matching URLs here (same slugs).
