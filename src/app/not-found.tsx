import type { Metadata } from "next";
import Link from "next/link";
import { Tape } from "@/components/tape";

export const metadata: Metadata = {
  title: "Page not found",
  description:
    "There's no page at this address. Go back to Tools for Techies to find free VS Code extensions, Chrome extensions and web tools by Hannah Redmond.",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-28 sm:px-8">
      <h1 className="text-[clamp(2.5rem,7vw,5rem)] leading-none">
        <Tape colour="pink" tilt={-2}>
          Not found
        </Tape>
      </h1>
      <p className="mt-10 max-w-md text-xl">There&apos;s no page at this address. It may have moved, or the link has a typo.</p>
      <Link
        href="/"
        className="mt-8 inline-flex min-h-12 items-center rounded-lg bg-foreground px-5 font-semibold text-background hover:bg-blue hover:text-white"
      >
        See all tools
      </Link>
    </div>
  );
}
