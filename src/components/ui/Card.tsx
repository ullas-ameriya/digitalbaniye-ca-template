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
        `,
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}