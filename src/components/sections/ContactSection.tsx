import type {
  ContactConfig,
} from "@/types/content.types";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";

import { Card } from "@/components/ui/Card";

import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";

interface ContactSectionProps {
  config: ContactConfig;
}

export function ContactSection({
  config,
}: ContactSectionProps) {
  return (
    <Section>
      <Container>
        <div
          className="
            grid
            gap-10
            lg:grid-cols-2
          "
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

            {config.description && (
              <p
                className="
                  mb-8
                  text-(--color-muted)
                "
              >
                {config.description}
              </p>
            )}

            <div className="space-y-4">
              {config.phone && (
                <p>
                  <strong>
                    Phone:
                  </strong>{" "}
                  {config.phone}
                </p>
              )}

              {config.email && (
                <p>
                  <strong>
                    Email:
                  </strong>{" "}
                  {config.email}
                </p>
              )}

              {config.address && (
                <p>
                  <strong>
                    Address:
                  </strong>{" "}
                  {config.address}
                </p>
              )}
            </div>
          </div>

          <Card className="p-8">
            <div className="space-y-4">
              <Input placeholder="Full Name" />

              <Input placeholder="Phone Number" />

              <Textarea placeholder="Message" />

              <Button fullWidth>
                Submit
              </Button>
            </div>
          </Card>
        </div>

        {config.mapEmbedUrl && (
          <div className="mt-12">
            <iframe
              src={config.mapEmbedUrl}
              width="100%"
              height="450"
              loading="lazy"
              className="
                rounded-lg
                border-0
              "
            />
          </div>
        )}
      </Container>
    </Section>
  );
}