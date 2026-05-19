import {
  useEffect,
  useState,
} from "react";

import { motion } from "framer-motion";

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
        h-[75vh]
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
                animate-[slowZoom_20s_ease-in-out_infinite_alternate]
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

      <div
        className="
          absolute
          inset-0
          bg-linear-to-r
          from-black/85
          via-black/70
          to-black/40
        "
      />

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
      <motion.div
        initial={{
          opacity: 0,
          y: 40,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.8,
        }}
      >
        <div
          className="
            relative
            z-20
            flex
            h-[75vh]
            items-start
            pt-24
            md:pt-36
          "
        >
          <Container>
            <div className="max-w-3xl lg:max-w-4xl">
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
              <div
                className="
                  mb-6
                  inline-flex
                  items-center
                  rounded-full
                  border
                  border-white/20
                  bg-white/10
                  px-5
                  py-2
                  text-sm
                  backdrop-blur-md
                "
              >
                Trusted GST & Tax Advisor
              </div>
              <h1
                className="
                  mb-8
                  max-w-4xl
                  text-4xl
                  font-bold
                  leading-[1.1]
                  md:text-7xl
                "
              >
                {config.title}
              </h1>

              <div
                className="
                  mb-8
                  h-1
                  w-32
                  rounded-full
                  bg-(--color-accent)
                "
              />

              {config.description && (
                <p
                  className="
                    mb-8
                    max-w-2xl
                    text-lg
                    text-white/85
                    md:text-xl
                  "
                >
                  {config.description}
                </p>
              )}

              {config.cta && (
                <div className="flex gap-4">
                <Button
                  size="lg"
                  onClick={onCTA}
                >
                  {config.cta.label}
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                >
                  View Expertise
                </Button>
              </div>
              )}

            </div>
            
          </Container>

          <div
            className="
              absolute
              bottom-10
              right-10
              hidden
              z-30
              rounded-3xl
              border
              border-white/50
              bg-white/88
              p-8
              text-slate-900
              backdrop-blur-xl
              lg:block
              shadow-xl
            "
          >
            <div className="text-4xl font-bold">
              25+
            </div>

            <p className="mt-2 text-slate-600">
              Years of Practice
            </p>
          </div>
          
        </div>
      </motion.div>
    </section>
  );
}
