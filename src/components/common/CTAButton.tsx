import type {
  ComponentProps,
} from "react";

import { Button } from "@/components/ui/Button";

interface CTAButtonProps
  extends ComponentProps<typeof Button> {
  trackingId?: string;
}

export function CTAButton({
  trackingId,
  ...props
}: CTAButtonProps) {
  return (
    <Button
      {...props}
      onClick={(e) => {
        console.log(
          "CTA_CLICK",
          trackingId
        );

        props.onClick?.(e);
      }}
    />
  );
}