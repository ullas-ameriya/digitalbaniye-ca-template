import {
  useState,
} from "react";

import {
  Menu,
} from "lucide-react";

import type {
  NavigationItem,
} from "@/types/navigation.types";

import { Button } from "@/components/ui/Button";

import { Container } from "./Container";

import { MobileDrawer } from "./MobileDrawer";

interface NavbarProps {
  logo?: string;
  logoImage?: string;
  items: NavigationItem[];
  ctaLabel?: string;
  onCtaClick?: () => void;
}

export function Navbar({
  logo,
  logoImage,
  items,
  ctaLabel = "Book Appointment",
  onCtaClick,
}: NavbarProps) {
  const [open, setOpen] =
    useState(false);

  return (
    <>
      <header
        className="
          sticky
          top-0
          z-40
          border-b
          border-(--color-border)
          bg-white/90
          backdrop-blur-md
        "
      >
        <Container>
          <div
            className="
              flex
              h-20
              items-center
              justify-between
            "
          >
            <div
              className="
                text-xl
                font-bold
              "
            >
              <div
                className="
                  flex
                  items-center
                  gap-3
                "
              >
                {logoImage && (
                  <img
                    src={logoImage}
                    alt={logo ?? "Logo"}
                    className="
                      h-14
                      w-auto
                      object-contain
                    "
                  />
                )}

                {logo && (
                  <span
                    className="
                      hidden
                      text-xl
                      font-bold
                      md:block
                    "
                  >
                    {logo}
                  </span>
                )}
              </div>
            </div>

            <nav
              className="
                hidden
                items-center
                gap-8
                md:flex
              "
            >
              {items.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="
                    text-sm
                    font-semibold
                    tracking-[0.02em]
                    text-(--color-muted)
                    transition-colors
                    hover:text-(--color-primary)
                  "
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div
              className="
                hidden
                md:block
              "
            >
              <Button
                onClick={onCtaClick}
              >
                {ctaLabel}
              </Button>
            </div>

            <button
              className="
                md:hidden
              "
              onClick={() =>
                setOpen(true)
              }
            >
              <Menu size={28} />
            </button>
          </div>
        </Container>
      </header>

      <MobileDrawer
        open={open}
        onClose={() =>
          setOpen(false)
        }
        items={items}
      />
    </>
  );
}
