import type {
  HTMLAttributes,
  PropsWithChildren,
} from "react";

import { cn } from "@/lib/cn";

interface SectionProps
  extends HTMLAttributes<HTMLElement>,
    PropsWithChildren {}

export function Section({
  children,
  className,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(
        `
          py-16
          md:py-24
        `,
        className
      )}
      {...props}
    >
      {children}
    </section>
  );
}
