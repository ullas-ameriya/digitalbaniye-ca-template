import type {
  ButtonHTMLAttributes,
  PropsWithChildren,
} from "react";

import { cn } from "@/lib/cn";

type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost";

type ButtonSize =
  | "sm"
  | "md"
  | "lg";

interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    PropsWithChildren {
  variant?: ButtonVariant;

  size?: ButtonSize;

  fullWidth?: boolean;
}

export function Button({
  children,
  className,
  variant = "primary",
  size = "md",
  fullWidth,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        `
          inline-flex
          items-center
          justify-center
          rounded-md
          font-semibold
          tracking-[0.01em]
          transition-all
          duration-200
          cursor-pointer
          focus-visible:outline-none
          focus-visible:ring-2
          focus-visible:ring-(--color-accent)
          focus-visible:ring-offset-2
          focus-visible:ring-offset-white
        `,

        // variants
        variant === "primary" &&
          `
            bg-(--color-primary)
            text-white
            shadow-[0_10px_20px_rgba(15,23,42,0.16)]
            hover:-translate-y-0.5
            hover:opacity-95
          `,

        variant === "secondary" &&
          `
            bg-(--color-accent)
            text-black
            shadow-[0_10px_20px_rgba(212,175,55,0.28)]
            hover:-translate-y-0.5
            hover:opacity-95
          `,

        variant === "outline" &&
          `
            border
            border-(--color-border)
            bg-white
            text-(--color-text)
            hover:border-(--color-primary)
            hover:bg-(--color-surface)
          `,

        variant === "ghost" &&
          `
            bg-transparent
            text-(--color-text)
            hover:bg-(--color-surface)
          `,

        // sizes
        size === "sm" &&
          "h-10 px-4 text-sm",

        size === "md" &&
          "h-12 px-6 text-sm",

        size === "lg" &&
          "h-14 px-8 text-base",

        fullWidth && "w-full",

        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
