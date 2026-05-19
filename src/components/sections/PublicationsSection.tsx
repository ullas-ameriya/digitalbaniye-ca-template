import type {
  PublicationItem,
} from "@/types/content.types";

import { motion } from "framer-motion";

import { Button } from "@/components/ui/Button";

import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";

interface PublicationsSectionProps {
  items: PublicationItem[];
}

export function PublicationsSection({
  items,
}: PublicationsSectionProps) {
  return (
    <Section>
      <Container>
        <div className="mb-14">
          <p
            className="
              mb-4
              text-sm
              uppercase
              tracking-[0.2em]
              text-(--color-accent)
            "
          >
            Publications
          </p>

          <h2
            className="
              text-4xl
              font-bold
              md:text-5xl
            "
          >
            Published Works &
            Contributions
          </h2>
        </div>

        <div
          className="
            grid
            gap-8
            md:grid-cols-2
            lg:grid-cols-3
          "
        >
          {items.map((item) => (
            <motion.div
              key={item.title}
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
                duration: 0.5,
              }}
              className="
                overflow-hidden
                rounded-lg
                border
                border-(--color-border)
                bg-white
                shadow-(--shadow-card)
              "
            >
              <div className="h-90">
                <img
                  src={item.image}
                  alt={item.title}
                  className="
                    h-full
                    w-full
                    object-cover
                  "
                />
              </div>

              <div className="p-8">
                <h3
                  className="
                    mb-3
                    text-2xl
                    font-semibold
                  "
                >
                  {item.title}
                </h3>

                {item.subtitle && (
                  <p
                    className="
                      mb-6
                      text-(--color-muted)
                    "
                  >
                    {item.subtitle}
                  </p>
                )}

                {item.href && (
                  <Button>
                    Learn More
                  </Button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}