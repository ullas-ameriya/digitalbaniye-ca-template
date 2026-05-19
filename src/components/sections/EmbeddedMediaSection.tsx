import type {
  EmbeddedMediaItem,
} from "@/types/content.types";

import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";

interface EmbeddedMediaSectionProps {
  title: string;

  items: EmbeddedMediaItem[];
}

export function EmbeddedMediaSection({
  title,
  items,
}: EmbeddedMediaSectionProps) {
  return (
    <Section>
      <Container>
        <h2
          className="
            mb-12
            text-4xl
            font-bold
          "
        >
          {title}
        </h2>

        <div
          className="
            grid
            gap-8
            md:grid-cols-2
          "
        >
          {items.map((item) => (
            <div key={item.embedUrl}>
              <div
                className="
                  aspect-video
                  overflow-hidden
                  rounded-lg
                "
              >
                <iframe
                  src={item.embedUrl}
                  allowFullScreen
                  className="
                    h-full
                    w-full
                    border-0
                  "
                />
              </div>

              {item.title && (
                <p
                  className="
                    mt-4
                    font-medium
                  "
                >
                  {item.title}
                </p>
              )}
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}