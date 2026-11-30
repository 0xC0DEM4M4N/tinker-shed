"use client";

import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

const options = [
  { value: "light", label: "Light", icon: "M12 4V2m0 20v-2m8-8h2M2 12h2m13.66-5.66 1.41-1.41M4.93 19.07l1.41-1.41m0-11.32L4.93 4.93m14.14 14.14-1.41-1.41M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z" },
  { value: "dark", label: "Dark", icon: "M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" },
  { value: "system", label: "System", icon: "M4 5h16v11H4zM9 20h6m-3-4v4" },
] as const;

const subscribe = () => () => {};

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  // Only read the theme on the client, to avoid a hydration mismatch.
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  const current = mounted ? (theme ?? "system") : undefined;

  return (
    <fieldset className="flex items-center rounded-full border border-border bg-surface p-0.5">
      <legend className="sr-only">Colour theme</legend>
      {options.map((opt) => (
        <label
          key={opt.value}
          className="relative grid size-9 cursor-pointer place-items-center rounded-full text-muted transition-colors hover:text-foreground has-checked:bg-accent-soft has-checked:text-foreground has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent"
        >
          <input
            type="radio"
            name="theme"
            value={opt.value}
            checked={current === opt.value}
            onChange={() => setTheme(opt.value)}
            className="peer sr-only"
          />
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="size-[18px]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d={opt.icon} />
          </svg>
          <span className="sr-only">{opt.label} theme</span>
        </label>
      ))}
    </fieldset>
  );
}
