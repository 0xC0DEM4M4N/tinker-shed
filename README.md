# toolsfortechies.dev

Landing page for Hannah Redmond's (Code Maman) free, open source developer tools: VS Code extensions, themes, Chrome extensions and web tools.

Next.js (App Router, TypeScript) + Tailwind CSS v4, built as a static export.

## Develop

```bash
npm install
npm run dev
```

## Add or edit a tool

All tools live in `src/lib/site.ts` (`toolGroups`). Add an entry to the right group; set `status: "new"` for a badge or `status: "soon"` for an unlinked "Coming soon" card. The hero count, nav, footer and JSON-LD update automatically.

## Deploy (Cloudflare Pages)

- Build command: `npm run build`
- Output directory: `out`
- Production branch: `main`

Indexing is automatic: builds on `main` are indexable, preview branches get `noindex` and a disallow-all `robots.txt`. On another host, set `SITE_ENV=production` for the production build.

## After launch

- Verify the domain in Google Search Console and submit `https://toolsfortechies.dev/sitemap.xml`.
- Check the Buy Me a Coffee widget appears bottom-right on the live site.
- If you change the brand colours, regenerate `public/og.png` and `public/apple-icon.png`.
