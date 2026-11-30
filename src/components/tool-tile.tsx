import type { Tool } from "@/lib/tools";
import { ToolIcon } from "./tool-icon";

const tileBg = { pink: "bg-tile-pink", blue: "bg-tile-blue", yellow: "bg-tile-yellow" } as const;

export function ToolTile({ tool, size = "sm" }: { tool: Tool; size?: "sm" | "lg" }) {
  const lg = size === "lg";
  return (
    <div
      className={`grid shrink-0 place-items-center ${tileBg[tool.tape]} ${
        lg ? "size-48 rounded-[2rem] sm:size-60" : "size-[4.5rem] rounded-2xl"
      }`}
    >
      <ToolIcon name={tool.icon} className={lg ? "size-28 sm:size-36" : "size-11"} />
    </div>
  );
}
