import type {
  TestimonialItem,
} from "@/types/content.types";

import { Card } from "@/components/ui/Card";

import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";

interface TestimonialsSectionProps {
  title: string;
  items: TestimonialItem[];
}

export function TestimonialsSection({
  title,
  items,
}: TestimonialsSectionProps) {
  return (
    <Section
      className="
        bg-(--color-surface)
      "
    >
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
              key={item.name}
              className="p-8"
            >
              <p
                className="
                  mb-6
                  text-lg
                  leading-relaxed
                "
              >
                "{item.quote}"
              </p>

              <div>
                <h4
                  className="
                    font-semibold
                  "
                >
                  {item.name}
                </h4>

                {item.role && (
                  <p
                    className="
                      text-sm
                      text-(--color-muted)
                    "
                  >
                    {item.role}
                  </p>
                )}
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}