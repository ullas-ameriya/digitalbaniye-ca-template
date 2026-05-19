import {
  motion,
} from "framer-motion";

import type {
  PropsWithChildren,
} from "react";

interface FadeInProps
  extends PropsWithChildren {
  delay?: number;
}

export function FadeIn({
  children,
  delay = 0,
}: FadeInProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 24,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
      }}
      transition={{
        duration: 0.5,
        delay,
      }}
    >
      {children}
    </motion.div>
  );
}