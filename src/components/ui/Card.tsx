import type {
  HTMLAttributes,
  PropsWithChildren,
} from "react";

import { cn } from "@/lib/cn";

interface CardProps
  extends HTMLAttributes<HTMLDivElement>,
    PropsWithChildren {}

export function Card({
  children,
  className,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        `
          rounded-lg
          border
          border-(--color-border)
          bg-(--color-surface)
          shadow-(--shadow-card)
          transition-all
          duration-300
          hover:-translate-y-1
          hover:shadow-[0_16px_32px_rgba(15,23,42,0.12)]
        `,
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
