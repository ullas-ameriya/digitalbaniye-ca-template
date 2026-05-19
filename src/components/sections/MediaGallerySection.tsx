import type {
  GalleryItem,
} from "@/types/content.types";

import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";

interface MediaGallerySectionProps {
  title: string;

  items: GalleryItem[];
}

export function MediaGallerySection({
  title,
  items,
}: MediaGallerySectionProps) {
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
            gap-6
            md:grid-cols-2
            lg:grid-cols-3
          "
        >
          {items.map((item) => (
            <div
              key={item.image}
              className="
                overflow-hidden
                rounded-lg
              "
            >
              <img
                src={item.image}
                alt={
                  item.title ??
                  "Gallery Image"
                }
                className="
                  h-80
                  w-full
                  object-cover
                  transition-transform
                  duration-500
                  hover:scale-105
                "
              />
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}