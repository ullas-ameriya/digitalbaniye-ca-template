import {
  useState,
} from "react";

import type {
  FAQItem,
} from "@/types/content.types";

import { motion } from "framer-motion";

import { ChevronDown } from "lucide-react";

import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";

interface FAQSectionProps {
  items: FAQItem[];
}

export function FAQSection({
  items,
}: FAQSectionProps) {
  const [active, setActive] =
    useState<number | null>(0);

  return (
    <Section
      className="
        bg-(--color-surface)
      "
    >
      <Container className="max-w-4xl">
        <div className="mb-14 text-center">
          <p
            className="
              mb-4
              text-sm
              uppercase
              tracking-[0.2em]
              text-(--color-accent)
            "
          >
            FAQs
          </p>

          <h2
            className="
              text-4xl
              font-bold
              md:text-5xl
            "
          >
            Frequently Asked
            Questions
          </h2>
        </div>

        <div className="space-y-4">
          {items.map(
            (item, index) => {
              const isOpen =
                active === index;

              return (
                <motion.div
                  key={item.question}
                  layout
                  className="
                    overflow-hidden
                    rounded-3xl
                    border
                    border-(--color-border)
                    bg-white
                  "
                >
                  <button
                    onClick={() =>
                      setActive(
                        isOpen
                          ? null
                          : index
                      )
                    }
                    className="
                      flex
                      w-full
                      items-center
                      justify-between
                      p-6
                      text-left
                    "
                  >
                    <span
                      className="
                        text-lg
                        font-semibold
                      "
                    >
                      {item.question}
                    </span>

                    <ChevronDown
                      className={`
                        transition-transform
                        ${
                          isOpen
                            ? "rotate-180"
                            : ""
                        }
                      `}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6">
                      <p
                        className="
                          leading-relaxed
                          text-(--color-muted)
                        "
                      >
                        {item.answer}
                      </p>
                    </div>
                  )}
                </motion.div>
              );
            }
          )}
        </div>
      </Container>
    </Section>
  );
}