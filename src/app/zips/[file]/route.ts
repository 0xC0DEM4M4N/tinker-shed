import { skills, skillZip } from "@/lib/skills";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return [{ file: "all-skills.zip" }, ...skills.map((s) => ({ file: `${s.name}.zip` }))];
}

export async function GET(_req: Request, { params }: RouteContext<"/zips/[file]">) {
  const { file } = await params;
  const name = file === "all-skills.zip" ? undefined : file.replace(/\.zip$/, "");
  return new Response(new Uint8Array(skillZip(name)), { headers: { "Content-Type": "application/zip" } });
}
