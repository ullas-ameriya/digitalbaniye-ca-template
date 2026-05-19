import type {
  StatItem,
} from "@/types/content.types";

import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";

interface StatsSectionProps {
  items: StatItem[];
}

export function StatsSection({
  items,
}: StatsSectionProps) {
  return (
    <Section
      className="
        bg-(--color-primary)
        text-white
      "
    >
      <Container>
        <div className="mb-10 text-center">
          <p
            className="
              mb-3
              text-sm
              font-semibold
              uppercase
              tracking-[0.2em]
              text-(--color-accent)
            "
          >
            Track Record
          </p>
        </div>

        <div
          className="
            grid
            gap-10
            text-center
            md:grid-cols-2
            lg:grid-cols-4
          "
        >
          {items.map((item) => (
            <div key={item.label}>
              <h3
                className="
                  mb-2
                  text-5xl
                  font-bold
                "
              >
                {item.value}
              </h3>

              <p
                className="
                  text-white/80
                "
              >
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
