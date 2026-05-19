import { motion } from "framer-motion";

import { Button } from "@/components/ui/Button";

import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";

interface CTASectionProps {
  title: string;

  description: string;

  buttonLabel: string;

  onClick?: () => void;
}

export function CTASection({
  title,
  description,
  buttonLabel,
  onClick,
}: CTASectionProps) {
  return (
    <Section
      className="
        relative
        overflow-hidden
        bg-(--color-primary)
        text-white
      "
    >
      <div
        className="
          absolute
          inset-0
          bg-linear-to-r
          from-black/40
          to-transparent
        "
      />

      <Container>
        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.6,
          }}
          className="
            relative
            z-10
            text-center
          "
        >
          <p
            className="
              mb-4
              text-sm
              uppercase
              tracking-[0.2em]
              text-(--color-accent)
            "
          >
            Schedule A Consultation
          </p>

          <h2
            className="
              mx-auto
              mb-6
              max-w-4xl
              text-4xl
              font-bold
              leading-tight
              md:text-6xl
            "
          >
            {title}
          </h2>

          <p
            className="
              mx-auto
              mb-10
              max-w-2xl
              text-lg
              text-white/80
            "
          >
            {description}
          </p>

          <Button
            size="lg"
            variant="secondary"
            onClick={onClick}
          >
            {buttonLabel}
          </Button>
        </motion.div>
      </Container>
    </Section>
  );
}