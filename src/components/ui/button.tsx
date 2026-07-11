import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius-pill)] text-sm font-semibold tracking-wide transition-all duration-300 disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none",
  {
    variants: {
      variant: {
        primary:
          "bg-[var(--color-accent)] text-black shadow-[var(--shadow-glow)] hover:bg-[var(--color-accent-soft)] hover:-translate-y-0.5 active:translate-y-0",
        outline:
          "border border-[var(--border)] text-[var(--fg)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]",
        ghost: "text-[var(--fg)] hover:bg-[var(--surface)]",
        glass: "glass text-[var(--fg)] hover:border-[var(--color-accent)]",
      },
      size: {
        sm: "h-9 px-4 text-xs",
        md: "h-12 px-6",
        lg: "h-14 px-8 text-base",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

/**
 * Reusable Button. Use `variant` + `size` instead of ad-hoc className styling
 * so every CTA in the app stays visually consistent.
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
