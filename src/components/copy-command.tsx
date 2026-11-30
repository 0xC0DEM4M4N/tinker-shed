"use client";

import { useState } from "react";

/** A shell command with a copy button. The status is announced to screen readers. */
export function CopyCommand({ command, label }: { command: string; label: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="flex items-stretch overflow-hidden rounded-lg border-2 border-foreground bg-foreground text-background">
      <code className="min-w-0 flex-1 break-all border-0 bg-transparent px-4 py-3 text-[14px]">
        <span aria-hidden="true" className="select-none opacity-60">$ </span>
        {command}
      </code>
      <button
        type="button"
        onClick={copy}
        aria-label={`Copy ${label}`}
        className="min-w-20 shrink-0 bg-yellow px-4 font-semibold text-[#17191f] hover:bg-sheet hover:text-foreground"
      >
        {copied ? "Copied" : "Copy"}
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? `${label} copied` : ""}
      </span>
    </div>
  );
}
