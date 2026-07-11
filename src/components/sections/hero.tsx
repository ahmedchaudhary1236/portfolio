"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

/**
 * Post-card mockups representing Ahmed's actual output (carousels, reels
 * covers, brand posts) — the signature element of the design, standing in
 * for a generic stat-counter hero.
 */
const postCards = [
  { label: "Carousel Design", tag: "Instagram", rotate: -8, x: 40, y: -10 },
  { label: "Reel Cover", tag: "Instagram", rotate: 6, x: 210, y: 60 },
  { label: "Brand Post", tag: "Facebook", rotate: -3, x: 120, y: 190 },
];

export function Hero() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 60, damping: 20 });

  const rotateX = useTransform(springY, [-0.5, 0.5], [8, -8]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-8, 8]);

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const bounds = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - bounds.left) / bounds.width - 0.5);
    mouseY.set((e.clientY - bounds.top) / bounds.height - 0.5);
  }

  function handlePointerLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  return (
    <section className="relative overflow-hidden pt-40 pb-24 md:pt-48 md:pb-32">
      {/* Ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-0 h-[36rem] w-[36rem] rounded-full bg-[var(--color-accent)] opacity-[0.12] blur-[120px]"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 md:grid-cols-2">
        {/* Left: headline */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="glass inline-flex items-center gap-2 rounded-[var(--radius-pill)] px-4 py-2 text-xs font-medium text-[var(--fg-muted)]"
          >
            <Sparkles size={14} className="text-[var(--color-accent)]" />
            Social Media Manager &amp; Creative Designer
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            className="mt-6 font-[var(--font-display)] text-5xl font-bold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl"
          >
            Turning brands into
            <span className="block text-[var(--color-accent)]">scroll-stopping stories.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="mt-6 max-w-md text-base text-[var(--fg-muted)] md:text-lg"
          >
            I&rsquo;m Ahmed Hassan — I plan, design, and manage social media
            presences that turn feeds into brand experiences, one post at a
            time.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Link href="/portfolio" className={buttonVariants({ size: "lg" })}>
              View My Work <ArrowUpRight size={18} />
            </Link>
            <Link
              href="/contact"
              className={buttonVariants({ size: "lg", variant: "outline" })}
            >
              Start a Project
            </Link>
          </motion.div>
        </div>

        {/* Right: cursor-reactive post-card stack (signature element) */}
        <div
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="relative hidden h-[420px] md:block"
          style={{ perspective: 1000 }}
        >
          {postCards.map((card, i) => (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.12, ease: "easeOut" }}
              style={{
                x: card.x,
                y: card.y,
                rotate: card.rotate,
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }}
              className="glass absolute h-56 w-44 rounded-[var(--radius-card)] p-4 shadow-[var(--shadow-soft)]"
            >
              <div className="flex h-full flex-col justify-between">
                <div className="flex items-center justify-between">
                  <div className="h-8 w-8 rounded-full bg-[var(--color-accent)]/20" />
                  <span className="text-[10px] uppercase tracking-wider text-[var(--fg-muted)]">
                    {card.tag}
                  </span>
                </div>
                <div className="space-y-2">
                  <div className="h-2 w-3/4 rounded-full bg-[var(--fg)]/10" />
                  <div className="h-2 w-1/2 rounded-full bg-[var(--fg)]/10" />
                </div>
                <p className="font-[var(--font-display)] text-sm font-semibold">
                  {card.label}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
