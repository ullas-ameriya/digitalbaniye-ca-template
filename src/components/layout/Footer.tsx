import type {
  FooterConfig,
} from "@/types/content.types";

// import { Container } from "./Container";

interface FooterProps {
  config: FooterConfig;
}

export function Footer({
  config,
}: FooterProps) {
  return (
    <footer
      className="
        border-t
        border-(--color-border)
        bg-(--color-surface)
        py-16
      "
    >
      {/* <Container> */}
        <div
          className="
                grid
                grid-cols-1
                gap-10
                text-center
                md:grid-cols-3
                md:text-left
                justify-items-center
          "
        >
          <div>
            <h3
              className="
                mb-4
                text-2xl
                font-bold
              "
            >
              Digital Baniye CA Template
            </h3>

            {config.description && (
              <p
                className="
                  text-(--color-muted)
                "
              >
                {config.description}
              </p>
            )}
          </div>

          <div>
            <h4
              className="
                mb-4
                font-semibold
              "
            >
              Links
            </h4>

            <div className="space-y-3">
              {config.links?.map(
                (link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="block"
                  >
                    {link.label}
                  </a>
                )
              )}
            </div>
          </div>

          <div>
            <h4
              className="
                mb-4
                font-semibold
              "
            >
              Socials
            </h4>

            <div className="space-y-3">
              {config.socials?.map(
                (social) => (
                  <a
                    key={social.href}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="block"
                  >
                    {social.platform}
                  </a>
                )
              )}
            </div>
          </div>
        </div>

        {config.copyright && (
          <div
            className="
              mt-12
              border-t
              border-(--color-border)
              pt-6
              text-sm
              text-(--color-muted)
              text-center

            "
          >
            {config.copyright}
          </div>
        )}
      {/* </Container> */}
    </footer>
  );
}