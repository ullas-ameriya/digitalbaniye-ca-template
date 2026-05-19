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
          font-medium
          transition-all
          duration-300
          cursor-pointer
        `,

        // variants
        variant === "primary" &&
          `
            bg-(--color-primary)
            text-white
            hover:opacity-90
          `,

        variant === "secondary" &&
          `
            bg-(--color-accent)
            text-black
            hover:opacity-90
          `,

        variant === "outline" &&
          `
            border
            border-(--color-border)
            bg-white
            text-(--color-text)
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