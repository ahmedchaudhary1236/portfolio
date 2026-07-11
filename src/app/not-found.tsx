import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <p className="font-[var(--font-display)] text-8xl font-bold text-[var(--color-accent)]">
        404
      </p>
      <h1 className="mt-4 font-[var(--font-display)] text-2xl font-bold md:text-3xl">
        This page took a wrong turn.
      </h1>
      <p className="mt-3 max-w-sm text-sm text-[var(--fg-muted)]">
        The page you&rsquo;re looking for doesn&rsquo;t exist or has moved.
        Let&rsquo;s get you back on track.
      </p>
      <Link href="/" className={cn(buttonVariants({ size: "lg" }), "mt-8")}>
        Back to Home
      </Link>
    </section>
  );
}
