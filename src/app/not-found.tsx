import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page doesn't exist. Head back to Tools for Techies to browse free, open source VS Code extensions, Chrome extensions and web tools.",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-32 text-center sm:px-6">
      <p className="font-mono text-sm text-accent">404: command not found</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight">This page doesn&apos;t exist</h1>
      <p className="mt-4 text-muted">The link may be old, or the URL may have a typo.</p>
      <Link
        href="/"
        className="mt-8 inline-flex min-h-11 items-center rounded-xl bg-accent px-5 font-medium text-accent-foreground hover:opacity-90"
      >
        Back to all tools
      </Link>
    </div>
  );
}
