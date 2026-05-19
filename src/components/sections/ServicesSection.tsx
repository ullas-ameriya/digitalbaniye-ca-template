import type {
  ServiceItem,
} from "@/types/content.types";

import { Card } from "@/components/ui/Card";

import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";

interface ServicesSectionProps {
  title: string;
  items: ServiceItem[];
}

export function ServicesSection({
  title,
  items,
}: ServicesSectionProps) {
  return (
    <Section>
      <Container>
        <div className="mb-14">
          <h2
            className="
              text-4xl
              font-bold
            "
          >
            {title}
          </h2>
        </div>

        <div
          className="
            grid
            gap-6
            md:grid-cols-2
            lg:grid-cols-3
          "
        >
          {items.map((item) => (
            <Card
              key={item.title}
              className="p-8"
            >
              <h3
                className="
                  mb-4
                  text-2xl
                  font-semibold
                "
              >
                {item.title}
              </h3>

              <p
                className="
                  text-(--color-muted)
                "
              >
                {item.description}
              </p>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}