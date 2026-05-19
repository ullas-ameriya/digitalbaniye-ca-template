import type {
  InputHTMLAttributes,
} from "react";

import { cn } from "@/lib/cn";

interface InputProps
  extends InputHTMLAttributes<HTMLInputElement> {
  error?: string;
}

export function Input({
  className,
  error,
  ...props
}: InputProps) {
  return (
    <div className="w-full">
      <input
        className={cn(
          `
            h-12
            w-full
            rounded-md
            border
            border-(--color-border)
            bg-white
            px-4
            text-sm
            outline-none
            transition-all
            duration-200
            focus:border-(--color-primary)
            focus:ring-2
            focus:ring-(--color-primary)/10
          `,
          error &&
            "border-red-500 focus:border-red-500",
          className
        )}
        {...props}
      />

      {error && (
        <p className="mt-1 text-sm text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}