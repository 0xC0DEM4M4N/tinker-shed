import { skillFile, skills } from "@/lib/skills";

export const dynamic = "force-static";
export const dynamicParams = false;

// Raw skill files, fetched by install.sh.
export function generateStaticParams() {
  return skills.flatMap((s) => s.files.map((f) => ({ name: s.name, path: f.split("/") })));
}

export async function GET(_req: Request, { params }: RouteContext<"/skill-files/[name]/[...path]">) {
  const { name, path } = await params;
  const type = path.at(-1)?.endsWith(".md") ? "text/markdown; charset=utf-8" : "text/plain; charset=utf-8";
  return new Response(new Uint8Array(skillFile(name, path.join("/"))), { headers: { "Content-Type": type } });
}
