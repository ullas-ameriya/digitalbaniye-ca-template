import type {
  SplitContentConfig,
} from "@/types/content.types";

import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/common/SectionHeading";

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
            <SectionHeading
              eyebrow="About Us"
              title={config.title}
              description={config.description}
              align="left"
            />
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
