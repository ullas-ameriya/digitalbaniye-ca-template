import type {
  TextareaHTMLAttributes,
} from "react";

import { cn } from "@/lib/cn";

interface TextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: string;
}

export function Textarea({
  className,
  error,
  ...props
}: TextareaProps) {
  return (
    <div className="w-full">
      <textarea
        className={cn(
          `
            min-h-35
            w-full
            rounded-md
            border
            border-(--color-border)
            bg-white
            px-4
            py-3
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