import type { ReactNode } from "react";
import type { Tape as TapeColour } from "@/lib/tools";

export function Tape({
  colour,
  tilt = 0,
  className = "",
  children,
}: {
  colour: TapeColour;
  tilt?: number;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span className={`tape tape-${colour} ${className}`} style={tilt ? { rotate: `${tilt}deg` } : undefined}>
      {children}
    </span>
  );
}
