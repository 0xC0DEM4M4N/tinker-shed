import type { ReactNode } from "react";

export type IconName =
  | "regression"
  | "key"
  | "coins"
  | "buttons"
  | "horn"
  | "leaf"
  | "form"
  | "journey"
  | "bubbles"
  | "heap"
  | "branches"
  | "diff"
  | "report"
  | "twin"
  | "branchlist"
  | "shift"
  | "coauthor"
  | "bell"
  | "formfast"
  | "ticket"
  | "pen"
  | "camera"
  | "review"
  | "reply"
  | "scissors"
  | "broom"
  | "merge"
  | "lifebuoy";

const P = "var(--tape-pink)";
const B = "var(--tape-blue)";
const Y = "var(--tape-yellow)";
const G = "var(--tape-green)";
const S = "var(--sheet)";

const icons: Record<IconName, ReactNode> = {
  regression: (
    <>
      <rect x="7" y="10" width="34" height="26" rx="3" fill={S} />
      <path d="M12 18h18M12 24h12" />
      <rect x="23" y="26" width="34" height="26" rx="3" fill={P} />
      <path d="M28 34h18M28 40h12" stroke="var(--sheet)" />
      <path d="M36 5v54" />
      <circle cx="36" cy="31" r="5" fill={Y} />
    </>
  ),
  key: (
    <>
      <circle cx="21" cy="32" r="13" fill={Y} />
      <circle cx="17" cy="32" r="4" fill={S} />
      <path d="M34 32h24M50 32v8M57 32v6" />
    </>
  ),
  coins: (
    <>
      {[46, 37, 28].map((y) => (
        <g key={y}>
          <path d={`M8 ${y}v6a15 5.5 0 0 0 30 0v-6`} fill={Y} />
          <ellipse cx="23" cy={y} rx="15" ry="5.5" fill={Y} />
        </g>
      ))}
      <path d="M44 44l6-10 4 4 6-14" />
      <path d="M54 24h6v6" />
    </>
  ),
  buttons: (
    <>
      <rect x="4" y="20" width="56" height="24" rx="5" fill={B} />
      {[10, 27, 44].map((x) => (
        <g key={x}>
          <rect x={x} y="25" width="12" height="14" rx="3" fill={S} />
          <path d={`M${x + 4.5} 28.5l4 3.5-4 3.5z`} fill="currentColor" strokeWidth="1.5" />
        </g>
      ))}
    </>
  ),
  horn: (
    <>
      <path d="M22 56L32 6l10 50z" fill={P} />
      <path d="M26.5 44l12-6M28.5 34l8-4M30.5 24l4-2" />
      <ellipse cx="32" cy="56" rx="12" ry="3.5" fill={S} />
      <path d="M50 10v10M45 15h10" />
      <path d="M12 20v6M9 23h6" />
    </>
  ),
  leaf: (
    <>
      <path d="M12 52C10 28 26 10 54 10c0 28-16 44-42 42z" fill={G} />
      <path d="M12 52L40 24M24 40h10M30 34v-8" />
    </>
  ),
  form: (
    <>
      <rect x="10" y="5" width="40" height="54" rx="4" fill={S} />
      <rect x="16" y="13" width="28" height="8" rx="2" fill={Y} />
      <rect x="16" y="26" width="28" height="8" rx="2" fill={Y} />
      <rect x="16" y="41" width="16" height="9" rx="3" fill={P} />
      <path d="M44 38l12 6-5 2 4 7-3 2-4-7-4 4z" fill={S} />
    </>
  ),
  journey: (
    <>
      <path d="M11 52c8-2 10-14 21-16s16-10 20-20" strokeDasharray="1 7" />
      <circle cx="11" cy="52" r="5" fill={B} />
      <circle cx="32" cy="36" r="5" fill={Y} />
      <path d="M52 22c-6-6-11-9-11-14a11 11 0 0 1 22 0c0 5-5 8-11 14z" fill={P} />
      <circle cx="52" cy="8.5" r="3.5" fill={S} />
    </>
  ),
  bubbles: (
    <>
      <path d="M6 10h30a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4H18l-8 6v-6H6z" fill={B} />
      <path d="M16 27l7-13 7 13M19 22h8" stroke="var(--sheet)" />
      <path d="M58 30H30a4 4 0 0 0-4 4v14a4 4 0 0 0 4 4h16l8 6v-6h4z" fill={Y} />
      <path d="M33 38h18M33 45h12" />
    </>
  ),
  heap: (
    <>
      <rect x="6" y="42" width="14" height="14" rx="2" fill={B} />
      <rect x="22" y="42" width="14" height="14" rx="2" fill={S} />
      <rect x="14" y="26" width="14" height="14" rx="2" fill={S} />
      <rect x="38" y="42" width="14" height="14" rx="2" fill={B} />
      <circle cx="42" cy="21" r="12" fill={Y} />
      <circle cx="42" cy="21" r="6" fill={S} />
      <path d="M51 30l8 8" />
    </>
  ),
  branches: (
    <>
      <path d="M18 6v52M18 46c0-10 26-6 26-18V16" />
      <circle cx="18" cy="14" r="5" fill={S} />
      <circle cx="18" cy="30" r="5" fill={S} />
      <circle cx="18" cy="50" r="5" fill={S} />
      <circle cx="44" cy="28" r="5" fill={Y} />
      <circle cx="44" cy="12" r="5" fill={Y} />
    </>
  ),
  diff: (
    <>
      <rect x="5" y="8" width="25" height="48" rx="3" fill={S} />
      <rect x="34" y="8" width="25" height="48" rx="3" fill={S} />
      <path d="M10 18h14M10 34h14M10 42h10M39 18h14M39 42h10" />
      <rect x="8" y="23" width="19" height="7" rx="1.5" fill={Y} />
      <rect x="37" y="23" width="19" height="7" rx="1.5" fill={P} />
      <path d="M43 26.5h7" stroke="var(--sheet)" />
    </>
  ),
  report: (
    <>
      <path d="M10 6h28l12 12v40H10z" fill={S} />
      <path d="M38 6v12h12" />
      <circle cx="26" cy="29" r="10" fill={B} />
      <path d="M26 29V19a10 10 0 0 1 10 10z" fill={Y} />
      <path d="M17 46h26M17 52h18" />
    </>
  ),
  branchlist: (
    <>
      <rect x="6" y="8" width="52" height="48" rx="4" fill={S} />
      {[19, 32, 45].map((y, i) => (
        <g key={y}>
          <circle cx="15" cy={y} r="3.5" fill={i === 1 ? P : B} />
          <path d={`M24 ${y}h16`} />
          <circle cx="49" cy={y} r="3.5" fill={i === 1 ? P : Y} />
        </g>
      ))}
    </>
  ),
  shift: (
    <>
      <path d="M4 16h11l4 4h13v20H4z" fill={P} />
      <path d="M32 26h11l4 4h13v20H32z" fill={S} />
      <path d="M14 48c0 6 6 9 14 9M40 14c0-5-6-8-12-8" />
      <path d="M24 53l4 4-4 4M32 3l-4 3 4 4" />
    </>
  ),
  coauthor: (
    <>
      <circle cx="20" cy="18" r="8" fill={S} />
      <path d="M6 46c0-9 6-15 14-15s14 6 14 15z" fill={B} />
      <rect x="34" y="12" width="24" height="20" rx="5" fill={Y} />
      <circle cx="42" cy="22" r="2" fill="currentColor" strokeWidth="1" />
      <circle cx="50" cy="22" r="2" fill="currentColor" strokeWidth="1" />
      <path d="M46 12V6M30 56h28M30 56l6-6" />
    </>
  ),
  bell: (
    <>
      <path d="M14 44c4-4 4-8 4-16a14 14 0 0 1 28 0c0 8 0 12 4 16z" fill={Y} />
      <path d="M26 50a6 6 0 0 0 12 0" />
      <circle cx="48" cy="16" r="9" fill={P} />
      <path d="M44 16l3 3 5-6" stroke="var(--sheet)" />
    </>
  ),
  twin: (
    <>
      <rect x="4" y="12" width="26" height="40" rx="3" fill={S} />
      <rect x="34" y="12" width="26" height="40" rx="3" fill={B} />
      <path d="M4 20h26M34 20h26" />
      <path d="M10 30h14M10 37h10M40 30h14M40 37h10" />
      <path d="M40 37h10" stroke="var(--tape-yellow)" />
      <path d="M32 6v52" strokeDasharray="3 5" />
    </>
  ),
  formfast: (
    <>
      <rect x="6" y="6" width="38" height="52" rx="4" fill={S} />
      <rect x="12" y="14" width="26" height="8" rx="2" fill={P} />
      <rect x="12" y="27" width="26" height="8" rx="2" fill={P} />
      <rect x="12" y="40" width="16" height="8" rx="2" fill={S} />
      <path d="M50 8L38 34h10l-6 22 18-30H50l6-18z" fill={Y} />
    </>
  ),
  ticket: (
    <>
      <path d="M6 18h52v9a5 5 0 0 0 0 10v9H6v-9a5 5 0 0 0 0-10z" fill={P} />
      <path d="M22 18v28" strokeDasharray="2 5" stroke="var(--sheet)" />
      <path d="M30 28h18M30 36h12" stroke="var(--sheet)" />
    </>
  ),
  pen: (
    <>
      <path d="M8 6h28l10 10v42H8z" fill={S} />
      <path d="M14 22h20M14 30h24M14 38h14" />
      <path d="M40 50l14-24 6 4-14 24-7 3z" fill={Y} />
    </>
  ),
  camera: (
    <>
      <path d="M6 20h12l5-7h18l5 7h12v32H6z" fill={B} />
      <circle cx="32" cy="35" r="11" fill={S} />
      <circle cx="32" cy="35" r="5" fill={Y} />
      <path d="M49 26h4" stroke="var(--sheet)" />
    </>
  ),
  review: (
    <>
      <rect x="5" y="8" width="38" height="44" rx="3" fill={S} />
      <path d="M11 17h10M15 25h16M15 33h10M11 41h14" />
      <circle cx="40" cy="36" r="11" fill={Y} />
      <path d="M36 36l3 3 6-6" />
      <path d="M48 44l9 9" />
    </>
  ),
  reply: (
    <>
      <path d="M6 10h40a4 4 0 0 1 4 4v20a4 4 0 0 1-4 4H22l-10 8v-8H6z" fill={B} />
      <path d="M17 24l6 6 12-12" stroke="var(--sheet)" />
      <path d="M58 30v18h-4v6l-8-6H36" />
    </>
  ),
  scissors: (
    <>
      <circle cx="14" cy="46" r="8" fill={Y} />
      <circle cx="30" cy="54" r="8" fill={Y} />
      <path d="M20 41L56 10M25 47L48 8" />
    </>
  ),
  broom: (
    <>
      <path d="M44 6L30 32" />
      <path d="M22 30l14 7-6 21c-6 1-16-4-20-10z" fill={Y} />
      <path d="M17 46l8-6M22 52l7-8" />
      <path d="M46 46h12M50 54h6" />
    </>
  ),
  merge: (
    <>
      <path d="M16 8v48M46 14c0 18-30 14-30 30" />
      <circle cx="16" cy="14" r="5" fill={S} />
      <circle cx="46" cy="14" r="5" fill={P} />
      <circle cx="16" cy="50" r="6" fill={B} />
    </>
  ),
  lifebuoy: (
    <>
      <circle cx="32" cy="32" r="16" stroke={P} strokeWidth="12" strokeDasharray="12.57 12.57" transform="rotate(-22.5 32 32)" />
      <circle cx="32" cy="32" r="22" />
      <circle cx="32" cy="32" r="10" />
    </>
  ),
};

export function ToolIcon({ name, className = "size-16" }: { name: IconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {icons[name]}
    </svg>
  );
}
