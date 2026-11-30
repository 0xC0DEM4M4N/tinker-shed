// Turns ./skills into downloads and data for the site. Runs before `dev` and `build`.
//
//   skills/<name>/SKILL.md    the skill (required; frontmatter `name` must match the folder)
//   skills/<name>/card.json   how it shows on the site (optional)
//   skills/<name>/...         extra files are installed with the skill
//
// Writes (all git-ignored):
//   public/skills/<name>/...      raw files, fetched by the installer
//   public/zips/<name>.zip        one zip per skill, plus all-skills.zip
//   public/install.sh             curl | bash installer into ~/.claude/skills
//   src/generated/skills.json     data the pages read

import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import zlib from "node:zlib";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITE_URL = (process.env.SKILLS_BASE_URL || "https://toolsfortechies.dev").replace(/\/+$/, "");
const NAME_RE = /^[a-z0-9][a-z0-9-]*$/;

async function walk(dir, base = dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    if (e.name.startsWith(".")) continue;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(full, base)));
    else out.push(path.relative(base, full).split(path.sep).join("/"));
  }
  return out.sort();
}

function frontmatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const out = {};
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

const CRC = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
const crc32 = (buf) => {
  let c = 0xffffffff;
  for (const b of buf) c = CRC[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
};

// Minimal zip writer: deflate, fixed timestamp so builds are reproducible.
function zip(entries) {
  const parts = [];
  const central = [];
  let offset = 0;
  for (const { name, data } of entries) {
    const n = Buffer.from(name);
    const body = zlib.deflateRawSync(data);
    const crc = crc32(data);
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(0x0800, 6);
    local.writeUInt16LE(8, 8);
    local.writeUInt16LE(0x21, 12);
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(body.length, 18);
    local.writeUInt32LE(data.length, 22);
    local.writeUInt16LE(n.length, 26);
    parts.push(local, n, body);
    const c = Buffer.alloc(46);
    c.writeUInt32LE(0x02014b50, 0);
    c.writeUInt16LE(0x031e, 4);
    c.writeUInt16LE(20, 6);
    c.writeUInt16LE(0x0800, 8);
    c.writeUInt16LE(8, 10);
    c.writeUInt16LE(0x21, 14);
    c.writeUInt32LE(crc, 16);
    c.writeUInt32LE(body.length, 20);
    c.writeUInt32LE(data.length, 24);
    c.writeUInt16LE(n.length, 28);
    c.writeUInt32LE((0o100644 << 16) >>> 0, 38);
    c.writeUInt32LE(offset, 42);
    central.push(c, n);
    offset += 30 + n.length + body.length;
  }
  const cd = Buffer.concat(central);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(entries.length, 8);
  end.writeUInt16LE(entries.length, 10);
  end.writeUInt32LE(cd.length, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...parts, cd, end]);
}

const skillsDir = path.join(root, "skills");
const pub = path.join(root, "public");
await rm(path.join(pub, "skills"), { recursive: true, force: true });
await rm(path.join(pub, "zips"), { recursive: true, force: true });
await mkdir(path.join(pub, "zips"), { recursive: true });
await mkdir(path.join(root, "src", "generated"), { recursive: true });

const skills = [];
const everything = [];
for (const d of await readdir(skillsDir, { withFileTypes: true })) {
  if (!d.isDirectory() || d.name.startsWith(".")) continue;
  const dir = path.join(skillsDir, d.name);
  if (!NAME_RE.test(d.name)) throw new Error(`skills/${d.name}: use lowercase letters, digits and hyphens`);
  const md = await readFile(path.join(dir, "SKILL.md"), "utf8").catch(() => {
    throw new Error(`skills/${d.name}: SKILL.md is missing`);
  });
  const fm = frontmatter(md);
  if (fm.name !== d.name) throw new Error(`skills/${d.name}/SKILL.md: frontmatter name "${fm.name}" must match the folder`);
  if (!fm.description) throw new Error(`skills/${d.name}/SKILL.md: frontmatter needs a description`);
  let card = {};
  try {
    card = JSON.parse(await readFile(path.join(dir, "card.json"), "utf8"));
  } catch (e) {
    if (e.code !== "ENOENT") throw new Error(`skills/${d.name}/card.json: ${e.message}`);
  }

  const files = (await walk(dir)).filter((f) => f !== "card.json");
  const entries = [];
  for (const f of files) {
    const data = await readFile(path.join(dir, f));
    const dest = path.join(pub, "skills", d.name, f);
    await mkdir(path.dirname(dest), { recursive: true });
    await writeFile(dest, data);
    entries.push({ name: `${d.name}/${f}`, data });
  }
  await writeFile(path.join(pub, "zips", `${d.name}.zip`), zip(entries));
  everything.push(...entries);

  skills.push({
    name: d.name,
    slug: d.name.replace(/^codemaman-/, ""),
    title: card.title || d.name,
    category: card.category || "More",
    order: card.order ?? 999,
    summary: card.summary || fm.description,
    description: fm.description,
    ask: card.ask || "",
    slash: card.slash || `/${d.name}`,
    needs: card.needs || "",
    safety: card.safety || "",
    stamp: card.stamp || "",
    uses: card.uses || [],
    files,
    body: md.replace(/^---[\s\S]*?---\s*/, ""),
  });
}
if (!skills.length) throw new Error("No skills found in ./skills");
skills.sort((a, b) => a.order - b.order || a.name.localeCompare(b.name));
await writeFile(path.join(pub, "zips", "all-skills.zip"), zip(everything));
await writeFile(path.join(root, "src", "generated", "skills.json"), JSON.stringify(skills, null, 2));

const cases = skills.map((s) => `    ${s.name}) echo "${s.files.join(" ")}" ;;`).join("\n");
await writeFile(
  path.join(pub, "install.sh"),
  `#!/usr/bin/env bash
# Tools for Techies: install Claude Code skills into ~/.claude/skills
#
#   curl -fsSL ${SITE_URL}/install.sh | bash                    # all skills
#   curl -fsSL ${SITE_URL}/install.sh | bash -s -- NAME ...     # some skills
#   curl -fsSL ${SITE_URL}/install.sh | bash -s -- --list       # list them
set -euo pipefail

BASE="\${TFT_URL:-${SITE_URL}}"
BASE="\${BASE%/}"
DEST="$HOME/.claude/skills"
ALL=(${skills.map((s) => s.name).join(" ")})

files_for() {
  case "$1" in
${cases}
    *) echo "" ;;
  esac
}

if [ "\${1:-}" = "--list" ]; then printf '%s\\n' "\${ALL[@]}"; exit 0; fi

want=("$@")
if [ \${#want[@]} -eq 0 ]; then want=("\${ALL[@]}"); fi

count=0
for s in "\${want[@]}"; do
  f="$(files_for "$s")"
  if [ -z "$f" ]; then echo "Unknown skill: $s (try --list)" >&2; exit 1; fi
  for p in $f; do
    mkdir -p "$DEST/$s/$(dirname "$p")"
    curl -fsSL "$BASE/skills/$s/$p" -o "$DEST/$s/$p"
  done
  echo "  installed $s"
  count=$((count + 1))
done
echo "Done: $count skill(s) in $DEST. Restart Claude Code to pick them up."
`,
);

console.log(`skills: ${skills.length} built (installer points at ${SITE_URL})`);
