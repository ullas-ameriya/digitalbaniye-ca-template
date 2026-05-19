import type {
  SplitContentConfig,
} from "@/types/content.types";

import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";

interface SplitContentSectionProps {
  config: SplitContentConfig;
}

export function SplitContentSection({
  config,
}: SplitContentSectionProps) {
  return (
    <Section>
      <Container>
        <div
          className={`
            grid
            items-center
            gap-14
            lg:grid-cols-2
            ${
              config.reverse
                ? "lg:[&>*:first-child]:order-2"
                : ""
            }
          `}
        >
          <div>
            <h2
              className="
                mb-6
                text-4xl
                font-bold
              "
            >
              {config.title}
            </h2>

            <p
              className="
                text-lg
                leading-relaxed
                text-(--color-muted)
              "
            >
              {config.description}
            </p>
          </div>

          <div>
            <img
              src={config.image}
              alt={config.title}
              className="
                w-full
                rounded-lg
                object-cover
              "
            />
          </div>
        </div>
      </Container>
    </Section>
  );
}