import type { IconName } from "@/components/tool-icon";

// Inline `code` in any string is rendered as <code>.

export type Tape = "pink" | "blue" | "yellow";
export type GroupId = "editor" | "browser" | "web";

export type Shot = { src: string; width: number; height: number; alt: string; caption: string };

export type Tool = {
  slug: string;
  name: string;
  /** One plain line for the index and meta. */
  line: string;
  /** 140–160 characters, for the page's meta description. */
  description: string;
  kind: string;
  group: GroupId;
  icon: IconName;
  tape: Tape;
  status?: "new" | "soon";
  /** Tools without a page here link out to this URL instead. */
  externalUrl?: string;
  version?: string;
  marketplaceId?: string;
  /** Chrome Web Store item ID. */
  chromeStoreId?: string;
  source?: string;
  features?: [string, string][];
  steps?: string[];
  table?: { caption: string; head: string[]; rows: string[][]; note?: string };
  shots?: Shot[];
  swatches?: { label: string; hex: string }[];
};

export const groups: { id: GroupId; title: string; blurb: string }[] = [
  { id: "editor", title: "In your editor", blurb: "VS Code extensions and themes." },
  { id: "browser", title: "In your browser", blurb: "Chrome extensions for QA work." },
  { id: "web", title: "On the command line and the web", blurb: "Standalone tools. Nothing to install in your editor." },
];

const GITHUB = "https://github.com/0xC0DEM4M4N";

export const tools: Tool[] = [
  {
    slug: "visual-regression-testing",
    name: "Visual Regression Testing",
    line: "Screenshot your branch, compare it to main, see what moved.",
    description:
      "A VS Code extension that runs Playwright visual regression tests against a main-branch baseline, switches branches for you and opens a side-by-side report.",
    kind: "VS Code extension",
    group: "editor",
    icon: "regression",
    tape: "pink",
    version: "1.7.0",
    marketplaceId: "CodeMaman.visual-regression-testing-with-playwright",
    source: GITHUB,
    features: [
      ["Baseline from main", "Captures main, then your branch, and diffs them."],
      ["Branch switching handled", "Does the Git checkouts and warns you about uncommitted work first."],
      ["Report with a slider", "Drag across before and after to spot the change."],
      ["Saved URL sets", "Keep the routes you test every time."],
      ["Works with your setup", "Uses your existing Playwright config."],
    ],
    steps: [
      "Commit or stash your changes.",
      "Run Visual Tests from the status bar.",
      "The extension captures main, then your branch.",
      "If anything differs, the report opens.",
    ],
    table: {
      caption: "Settings",
      head: ["Setting", "Default", "What it does"],
      rows: [
        ["`testPath`", "`tests/visual`", "Where your Playwright tests live"],
        ["`mainBranch`", "`main`", "Branch to take the baseline from"],
        ["`serverStartCommand`", "`npm run dev`", "Starts your dev server"],
        ["`serverPort`", "`3000`", "Port the dev server runs on"],
        ["`waitForSelector`", '`""`', "Element to wait for before each screenshot"],
        ["`autoRunOnSave`", "`false`", "Re-run tests when you save"],
      ],
    },
    shots: [
      {
        src: "/images/vrt-quick-pick.webp",
        width: 748,
        height: 1056,
        alt: "VS Code with the Visual Regression Testing quick pick open, offering Run Test and Show Report, and a Visual Tests item in the status bar",
        caption: "Run a test or open the last report from the status bar.",
      },
    ],
  },
  {
    slug: "oauth-token-generator",
    name: "OAuth Token Generator",
    line: "Get a bearer token for dev, staging or prod in one click.",
    description:
      "A VS Code extension that generates OAuth bearer tokens with the client credentials flow, for Auth0, Okta, Azure AD or any OAuth 2.0 provider.",
    kind: "VS Code extension",
    group: "editor",
    icon: "key",
    tape: "blue",
    version: "2.10.0",
    marketplaceId: "CodeMaman.oauth-token-generator",
    source: GITHUB,
    features: [
      ["Any provider", "Auth0, Okta, Azure AD or your own OAuth 2.0 endpoint."],
      ["One environment per stage", "Switch between dev, staging and prod."],
      ["Copied for you", "New tokens go straight to the clipboard."],
      ["Cached until expiry", "No extra calls while a token is still valid."],
      ["Stored securely", "Credentials live in VS Code's secret storage."],
      ["Shareable config", "Import and export environments as JSON."],
    ],
    steps: [
      "Run `OAuth: Configure Credentials` from the Command Palette.",
      "Add an environment for each stage.",
      "Click the key icon in the Activity Bar.",
      "Generate a token. It's on your clipboard.",
    ],
  },
  {
    slug: "claude-ai-cost-tracker",
    name: "Claude AI Cost Tracker",
    line: "See what Claude Code is costing you, today and this week.",
    description:
      "A VS Code extension that tracks Claude Code spend from your local session files, with daily and weekly totals, per-model costs and spending alerts.",
    kind: "VS Code extension",
    group: "editor",
    icon: "coins",
    tape: "yellow",
    version: "0.17.2",
    marketplaceId: "CodeMaman.vscode-extension-claude-code-ai-tracker",
    source: GITHUB,
    features: [
      ["Reads local files only", "Parses `~/.claude/projects/*.jsonl`. Nothing leaves your machine."],
      ["Today, this week, all time", "In the sidebar and the status bar."],
      ["Per model and project", "See where the tokens actually go."],
      ["Alerts", "Warns you when daily or weekly spend passes your limit."],
      ["Subscription or API", "Set `billingType` to match how you pay."],
    ],
    table: {
      caption: "Settings",
      head: ["Setting", "Default", "What it does"],
      rows: [
        ["`dailyAlertThreshold`", "`10`", "Daily alert, in USD"],
        ["`weeklyAlertThreshold`", "`50`", "Weekly alert, in USD"],
        ["`weekStartDay`", "`monday`", "First day of your week"],
        ["`pollIntervalMinutes`", "`5`", "How often to refresh"],
        ["`billingType`", "`api`", "`api` or `max` (subscription)"],
      ],
      note: "Override model prices with `aiUsageCost.customModelPricing`.",
    },
    shots: [
      {
        src: "/images/cost-tracker-dashboard.webp",
        width: 1400,
        height: 967,
        alt: "Cost tracker dashboard showing total, weekly and daily spend, token counts, and a seven-day chart of cost and requests",
        caption: "The dashboard: totals up top, usage over the last seven days below.",
      },
      {
        src: "/images/cost-tracker-sidebar.webp",
        width: 540,
        height: 1013,
        alt: "Cost tracker sidebar in VS Code showing today's and this week's spend, report links and alert settings",
        caption: "The sidebar keeps today's spend in view.",
      },
    ],
  },
  {
    slug: "git-branch-viewer",
    name: "Git Branch Viewer",
    line: "Every branch with its PR, CI state and reviews, in the sidebar.",
    description:
      "A VS Code extension that lists your branches with their pull request, CI status and review count, and switches or rebases onto main in one click.",
    kind: "VS Code extension",
    group: "editor",
    icon: "branchlist",
    tape: "blue",
    status: "new",
    version: "0.2.1",
    marketplaceId: "CodeMaman.codemamans-git-branch-viewer",
    source: "https://github.com/0xC0DEM4M4N/vscode-extension-git-branch-viewer",
    features: [
      ["One row per branch", "PR number, CI result, reviews and how far behind main it is."],
      ["Grouped for you", "Open PRs, local branches without one, and merged or closed."],
      ["PRs inside VS Code", "Description, checks, review comments, commits and files in a tab."],
      ["Rebase onto main", "Fetches, then rebases with `--autostash`."],
      ["Tidy up", "Delete a branch locally, or locally and on origin."],
    ],
    steps: [
      "Install and sign in to the GitHub CLI with `gh auth login`.",
      "Open Git Branch Viewer from the Activity Bar.",
      "Expand a branch, or click its PR, build or reviews row.",
    ],
    shots: [
      {
        src: "/images/branch-viewer.webp",
        width: 1064,
        height: 716,
        alt: "Git Branch Viewer sidebar listing open pull requests, one expanded to show its build failing, reviews, comparison with main, remote status and commits",
        caption: "A branch expanded to show its PR, build, reviews and commits. Demo data.",
      },
    ],
  },
  {
    slug: "ctxshift",
    name: "CtxShift",
    line: "Switch projects and get your tabs, terminals and branch back.",
    description:
      "A VS Code extension that switches between project folders in one click and restores each one's tabs, layout, terminals, Git branch and breakpoints.",
    kind: "VS Code extension",
    group: "editor",
    icon: "shift",
    tape: "pink",
    status: "new",
    version: "0.0.6",
    marketplaceId: "CodeMaman.ctxshift",
    source: "https://github.com/0xC0DEM4M4N/vscode-extension-ctxshift",
    features: [
      ["Comes back as you left it", "Open tabs, splits, terminals, breakpoints and the checked-out branch."],
      ["Same window", "Saves where you are, opens the next project, restores it."],
      ["Find every repo", "Scan a folder like `~/code` and add them all."],
      ["Favourites and groups", "Jump to a favourite with `Cmd+Alt+1` to `9`."],
      ["Safe with Git", "Skips the branch switch if you have uncommitted changes."],
    ],
    steps: [
      "Open CtxShift from the Activity Bar, or press `Cmd+Alt+P`.",
      "Add projects, or use Find Projects in Folder.",
      "Click a project to switch. `Cmd+Alt+O` takes you back.",
    ],
    shots: [
      {
        src: "/images/ctxshift.webp",
        width: 1400,
        height: 840,
        alt: "VS Code with the CtxShift projects list grouped into Favourites, Work and Personal, and the current project shown in the status bar",
        caption: "Projects grouped into favourites, work and personal. Demo projects.",
      },
    ],
  },
  {
    slug: "ai-coauthoring-tracker",
    name: "AI Co-Authoring Tracker",
    line: "How much of a branch was you, Claude or Copilot.",
    description:
      "A VS Code extension that tracks AI-assisted edits per branch, locally, and adds co-author trailers to commits and attribution summaries to your PRs.",
    kind: "VS Code extension",
    group: "editor",
    icon: "coauthor",
    tape: "yellow",
    status: "new",
    version: "0.0.46",
    marketplaceId: "CodeMaman.ai-coauthoring-tracker",
    source: "https://github.com/0xC0DEM4M4N/vscode-extension-ai-coauthoring-tracker",
    features: [
      ["By tool, not just \"AI\"", "Claude and Copilot by default. Add Cursor or any other provider."],
      ["Commit trailers", "Adds `AI-Coauthoring:` and `Co-authored-by:` lines to every commit."],
      ["PR summaries", "Keeps an attribution block in your PR description up to date."],
      ["Branch report", "Compare the split across every branch and file."],
      ["Local only", "Stored under `.git`. Nothing is sent or committed."],
    ],
    steps: [
      "Open the AI Co-Authoring panel in the Activity Bar.",
      "Pick the AI tool you're using and click Start.",
      "Commit as normal. The trailer is added for you.",
    ],
    shots: [
      {
        src: "/images/ai-coauthoring-report.webp",
        width: 1400,
        height: 776,
        alt: "Branch report table comparing the manual, Claude and Copilot share of edits on each branch and file",
        caption: "The branch report. Sample data.",
      },
      {
        src: "/images/ai-coauthoring-sidebar.webp",
        width: 520,
        height: 1115,
        alt: "AI Co-Authoring sidebar showing the current branch's split between manual, Claude, Copilot and Cursor, with provider and report controls",
        caption: "The sidebar, live as you type.",
      },
    ],
  },
  {
    slug: "pr-watcher",
    name: "PR Watcher",
    line: "A desktop notification the moment your PR's checks pass or fail.",
    description:
      "A VS Code extension that watches the CI checks on your GitHub pull requests and sends a system notification when they pass or fail. Uses the GitHub CLI.",
    kind: "VS Code extension",
    group: "editor",
    icon: "bell",
    tape: "pink",
    status: "new",
    version: "0.2.1",
    marketplaceId: "CodeMaman.pr-watch",
    features: [
      ["Watches when you push", "Picks up the PR for your branch and waits for the new commit's checks."],
      ["Real notifications", "macOS, Windows, WSL and Linux, when VS Code isn't focused."],
      ["Straight to the failure", "Cleaned-up failed log, and failures in the Problems panel."],
      ["Re-run failed jobs", "From the sidebar or the notification."],
      ["Compare with last green run", "What changed, and a flag when a failure looks flaky."],
      ["Copy failure context", "PR, errors and log tail, ready to paste into a chat."],
    ],
    steps: [
      "Install and sign in to the GitHub CLI with `gh auth login`.",
      "Push a branch that has a pull request.",
      "Carry on working. You'll be told when CI finishes.",
    ],
  },
  {
    slug: "status-bar-command-tasks",
    name: "Status Bar Command Tasks",
    line: "Your most-used scripts as buttons in the status bar.",
    description: "A VS Code extension that adds customisable task buttons to the status bar for common commands and scripts.",
    kind: "VS Code extension",
    group: "editor",
    icon: "buttons",
    tape: "blue",
    externalUrl: "https://marketplace.visualstudio.com/items?itemName=HannahRedmond.status-bar-command-tasks",
  },
  {
    slug: "unicorn-theme",
    name: "Unicorn Theme",
    line: "A pink VS Code theme with hot pink, purple and blue syntax.",
    description:
      "Unicorn Theme for VS Code: a soft pink background with hot pink keywords, blue strings and gold numbers. Colourful, readable and free.",
    kind: "VS Code theme",
    group: "editor",
    icon: "horn",
    tape: "pink",
    version: "0.4.0",
    marketplaceId: "CodeMaman.codemaman-unicorn-theme",
    source: GITHUB,
    swatches: [
      { label: "Background", hex: "#ffd9e8" },
      { label: "Keywords", hex: "#d946b5" },
      { label: "Functions", hex: "#ff69b4" },
      { label: "Strings", hex: "#22c3e6" },
      { label: "Numbers", hex: "#ffd700" },
      { label: "Status bar", hex: "#a855f7" },
    ],
    steps: [
      "Install the theme.",
      "Open the theme picker with `Cmd+K Cmd+T`.",
      "Choose CodeMaman Unicorn.",
    ],
  },
  {
    slug: "dev-garden-theme",
    name: "Dev Garden Theme",
    line: "Light and dark themes in garden colours.",
    description: "Dev Garden Theme for VS Code: a light and a dark theme in garden greens and browns.",
    kind: "VS Code theme",
    group: "editor",
    icon: "leaf",
    tape: "yellow",
    externalUrl: "https://marketplace.visualstudio.com/items?itemName=CodeMaman.vscode-theme-dev-garden",
  },
  {
    slug: "visual-regression-diff",
    name: "Visual Regression Diff",
    line: "Compare localhost, staging and production side by side.",
    description:
      "A Chrome extension that loads the same page on two sites side by side, marks what looks different and lists the code changes behind it. Runs locally.",
    kind: "Chrome extension",
    group: "browser",
    icon: "twin",
    tape: "blue",
    status: "new",
    version: "1.8.2",
    chromeStoreId: "mbfimldkkepmcnfopbojaijakmlpbemg",
    features: [
      ["Two sites, one view", "Navigation, scrolling and clicks stay in sync across both."],
      ["See the difference", "Overlay, swipe or raw diff, with a reveal slider."],
      ["Know why", "Lists added or missing elements, classes, attributes, text and styles."],
      ["Find it on the page", "Click a difference to highlight it in both panes."],
      ["Breakpoints", "1440, 1024, 768 and 375 px presets, or fully responsive."],
      ["Shareable report", "Export to HTML with screenshots and selectors."],
      ["Stays local", "Nothing is collected or sent anywhere."],
    ],
  },
  {
    slug: "autoformfast",
    name: "AutoFormFast",
    line: "Save what's in a form, refill it in one click.",
    description:
      "A Chrome extension that saves a form's values as named test scenarios and refills them in one click or with a shortcut. Works with React, Vue and Angular.",
    kind: "Chrome extension",
    group: "browser",
    icon: "formfast",
    tape: "pink",
    status: "new",
    version: "1.1.0",
    chromeStoreId: "cdjggihhnlcioojhaehgjjkeofeabmnl",
    features: [
      ["Scenarios", "Keep several saves per page: valid input, a bad email, an expired card."],
      ["One click or a shortcut", "`Alt+Shift+A` applies your latest save. Undo if needed."],
      ["Every field type", "Text, textareas, dropdowns, checkboxes and radio groups."],
      ["Same form, any environment", "Saves match by path, so localhost and staging share them."],
      ["Share with your team", "Export and import saves as JSON."],
      ["Stays in your browser", "Passwords are left out unless you include them."],
    ],
  },
  {
    slug: "url-journey-saver",
    name: "URL Journey Saver",
    line: "Record a click-through once, replay it whenever you need it.",
    description:
      "A Chrome extension that records the URLs you visit as a journey, then replays them in order. Useful for testing, documentation and reproducing bugs.",
    kind: "Chrome extension",
    group: "browser",
    icon: "journey",
    tape: "pink",
    status: "new",
    source: GITHUB,
    features: [
      ["Record", "Every URL you visit is saved with a timestamp."],
      ["Replay", "Steps through the journey for you, with delays you set."],
      ["Notes per step", "Add context for bug reports and docs."],
      ["Export as JSON", "Share with your team or feed it to test automation."],
    ],
    steps: ["Click Start Recording.", "Use your app as normal.", "Click Stop Recording and name the journey.", "Pick it later and click Replay."],
  },
  {
    slug: "translation-manager",
    name: "Translation Manager",
    line: "Edit translations in the UI. No JSON for the rest of the team.",
    description: "A Chrome extension for editing and exporting translation changes directly in the UI.",
    kind: "Chrome extension",
    group: "browser",
    icon: "bubbles",
    tape: "blue",
    status: "soon",
  },
  {
    slug: "browser-memory-heap",
    name: "Memory Heap Analysis",
    line: "Find what's leaking in your page's JavaScript heap.",
    description:
      "Analyse JavaScript heap memory in Chrome DevTools. Take snapshots, compare them, follow retainers back to GC roots and find memory leaks.",
    kind: "DevTools panel",
    group: "web",
    icon: "heap",
    tape: "blue",
    status: "new",
    source: GITHUB,
    features: [
      ["Snapshots", "See which objects are holding memory."],
      ["Compare two snapshots", "Spot what grew between them."],
      ["Retainer chains", "Follow an object back to whatever keeps it alive."],
      ["Allocation timeline", "Watch memory use as the page runs."],
    ],
    steps: ["Open Chrome DevTools.", "Go to the Memory Heap Analysis panel.", "Click Take Snapshot.", "Take another after using the page, then compare."],
  },
  {
    slug: "git-pr-review-status-summary",
    name: "Git Repo Status Reports",
    line: "A sprint's worth of branches, commits and contributors on one page.",
    description:
      "A command-line tool that reports on a Git repository: branch ages and divergence, commit history, contributor stats and change summaries.",
    kind: "Command-line tool",
    group: "web",
    icon: "branches",
    tape: "yellow",
    source: GITHUB,
    features: [
      ["Branches", "Age, last commit and divergence from main."],
      ["Commits", "Grouped by date, author or type."],
      ["Contributors", "Lines added and removed, per person."],
      ["Output", "HTML for people, JSON for dashboards, or plain text."],
    ],
    steps: [
      "Go to the root of a Git repository.",
      "Run `git-status-report`.",
      "Narrow it with `--since`, `--author` or `--format`.",
    ],
  },
  {
    slug: "compare-i18n-translation-files",
    name: "Compare i18n Files",
    line: "Two locale files side by side, with the missing keys flagged.",
    description:
      "A browser tool that compares two JSON translation files side by side, highlights missing keys and links each key to where it's used in your app.",
    kind: "Browser tool",
    group: "web",
    icon: "diff",
    tape: "pink",
    status: "new",
    source: GITHUB,
    features: [
      ["Side by side", "Matching, different and missing keys at a glance."],
      ["Missing only", "Filter down to what still needs translating."],
      ["Deep links", "Add your repo and app URLs to jump to each key."],
      ["Mapping files", "Link keys to routes and code locations."],
    ],
    steps: ["Drop in your source and translated JSON files.", "Optionally add your repo and app URLs.", "Filter to missing keys and work through them."],
  },
  {
    slug: "claude-code-tracking-report",
    name: "Claude Code Tracking Report",
    line: "A printable report of your Claude Code usage, cost and ROI.",
    description:
      "A browser tool that turns your local ~/.claude folder into a Claude Code usage report: costs, models, session types and ROI. Nothing is uploaded.",
    kind: "Browser tool",
    group: "web",
    icon: "report",
    tape: "blue",
    status: "new",
    source: GITHUB,
    features: [
      ["Runs locally", "Load your `~/.claude` folder. Nothing is uploaded."],
      ["Cost and tokens by model", "Haiku, Sonnet and Opus, charted."],
      ["ROI", "Compares spend with your hourly rate."],
      ["Skills and MCP tools", "Load `.claude.json` to see which get used."],
      ["Print-ready", "Every section expands when you print."],
    ],
    steps: [
      "Click Load ~/.claude folder and pick the folder.",
      "Set your hourly rate with the gear icon.",
      "Optionally load `.claude.json`.",
      "Read the report, or print it.",
    ],
  },
];

export const pagedTools = tools.filter((t) => !t.externalUrl && t.status !== "soon");

export function toolHref(t: Tool) {
  return t.externalUrl ?? (t.status === "soon" ? undefined : `/${t.slug}/`);
}

export function getTool(slug: string) {
  return pagedTools.find((t) => t.slug === slug);
}

export const availableCount = tools.filter((t) => t.status !== "soon").length;
