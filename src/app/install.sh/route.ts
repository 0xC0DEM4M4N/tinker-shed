import { siteConfig } from "@/lib/site";
import { skills } from "@/lib/skills";

export const dynamic = "force-static";

// curl -fsSL https://toolsfortechies.dev/install.sh | bash
export function GET() {
  const base = siteConfig.url;
  const cases = skills.map((s) => `    ${s.name}) echo "${s.files.join(" ")}" ;;`).join("\n");
  const script = `#!/usr/bin/env bash
# Tools for Techies: install Claude Code skills into ~/.claude/skills
#
#   curl -fsSL ${base}/install.sh | bash                    # all skills
#   curl -fsSL ${base}/install.sh | bash -s -- NAME ...     # some skills
#   curl -fsSL ${base}/install.sh | bash -s -- --list       # list them
set -euo pipefail

BASE="\${TFT_URL:-${base}}"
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
    curl -fsSL "$BASE/skill-files/$s/$p" -o "$DEST/$s/$p"
  done
  echo "  installed $s"
  count=$((count + 1))
done
echo "Done: $count skill(s) in $DEST. Restart Claude Code to pick them up."
`;
  return new Response(script, { headers: { "Content-Type": "text/x-shellscript; charset=utf-8" } });
}
