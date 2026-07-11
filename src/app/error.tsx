"use client";

import * as React from "react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  React.useEffect(() => {
    // In production, forward this to an error-tracking service.
    console.error(error);
  }, [error]);

  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <p className="font-[var(--font-display)] text-8xl font-bold text-[var(--color-accent)]">
        500
      </p>
      <h1 className="mt-4 font-[var(--font-display)] text-2xl font-bold md:text-3xl">
        Something broke on our end.
      </h1>
      <p className="mt-3 max-w-sm text-sm text-[var(--fg-muted)]">
        Try again, and if it keeps happening, reach out and I&rsquo;ll take a
        look.
      </p>
      <button
        type="button"
        onClick={() => reset()}
        className={cn(buttonVariants({ size: "lg" }), "mt-8")}
      >
        Try Again
      </button>
    </section>
  );
}
