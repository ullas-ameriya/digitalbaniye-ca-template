import {
  useEffect,
  useState,
} from "react";

import type {
  HeroConfig,
} from "@/types/content.types";

import { Button } from "@/components/ui/Button";

import { Container } from "@/components/layout/Container";

interface HeroSectionProps {
  config: HeroConfig;
  onCTA?: () => void;
}

export function HeroSection({
  config,
  onCTA,
}: HeroSectionProps) {
  const [activeIndex, setActiveIndex] =
  useState(0);

  const images = config.media.filter(
    (item) => item.type === "image"
  );

  useEffect(() => {
    if (images.length <= 1) {
      return;
    }

    const interval = setInterval(() => {
      setActiveIndex((prev) =>
        (prev + 1) % images.length
      );
    }, config.intervalMs ?? 5000);

    return () =>
      clearInterval(interval);
  }, [
    images.length,
    config.intervalMs,
  ]);
  return (
    <section
      className="
        relative
        //min-h-screen
        overflow-hidden
        bg-black
        text-white
        h-[80vh]
      "
    >
      {/* Background */}
      <div
        className="
          absolute
          inset-0
          z-0
        "
      >
        {images.map(
          (image, index) => (
            <img
              key={image.src}
              src={image.src}
              alt={config.title}
              className={`
                absolute
                inset-0
                h-full
                w-full
                object-cover
                transition-opacity
                duration-1000
                ${
                  index === activeIndex
                    ? "opacity-40"
                    : "opacity-0"
                }
              `}
            />
          )
        )}
      </div>

      {/* Overlay */}
      <div
        className="
          absolute
          inset-0
          z-10
          bg-black/30
        "
      />

      {/* Content */}
      <div
        className="
          relative
          z-20
          flex
          min-h-screen
          items-center
        "
      >
        <Container>
          <div className="max-w-3xl">
            {config.subtitle && (
              <p
                className="
                  mb-4
                  text-sm
                  uppercase
                  tracking-[0.2em]
                  text-white/70
                "
              >
                {config.subtitle}
              </p>
            )}

            <h1
              className="
                mb-6
                text-5xl
                font-bold
                leading-tight
                md:text-7xl
              "
            >
              {config.title}
            </h1>

            {config.description && (
              <p
                className="
                  mb-8
                  max-w-2xl
                  text-lg
                  text-white/80
                "
              >
                {config.description}
              </p>
            )}

            {config.cta && (
              <Button
                size="lg"
                onClick={onCTA}
              >
                {config.cta.label}
              </Button>
            )}
          </div>
        </Container>
      </div>
    </section>
  );
}