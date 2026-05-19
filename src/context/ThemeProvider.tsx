import {
  useEffect,
} from "react";

import type { PropsWithChildren } from "react";

import { caPremiumTheme } from "@/themes/ca-premium.theme";

import { ThemeContext } from "./theme-context";

export function ThemeProvider({
  children,
}: PropsWithChildren) {
  const theme = caPremiumTheme;

  useEffect(() => {
    const root = document.documentElement;

    // colors
    root.style.setProperty(
      "--color-primary",
      theme.colors.primary
    );

    root.style.setProperty(
      "--color-secondary",
      theme.colors.secondary
    );

    root.style.setProperty(
      "--color-accent",
      theme.colors.accent
    );

    root.style.setProperty(
      "--color-background",
      theme.colors.background
    );

    root.style.setProperty(
      "--color-surface",
      theme.colors.surface
    );

    root.style.setProperty(
      "--color-text",
      theme.colors.text
    );

    root.style.setProperty(
      "--color-muted",
      theme.colors.muted
    );

    root.style.setProperty(
      "--color-border",
      theme.colors.border
    );

    // fonts
    root.style.setProperty(
      "--font-heading",
      theme.fonts.heading
    );

    root.style.setProperty(
      "--font-body",
      theme.fonts.body
    );

    // radius
    root.style.setProperty(
      "--radius-sm",
      theme.radius.sm
    );

    root.style.setProperty(
      "--radius-md",
      theme.radius.md
    );

    root.style.setProperty(
      "--radius-lg",
      theme.radius.lg
    );

    // shadows
    root.style.setProperty(
      "--shadow-card",
      theme.shadows.card
    );
  }, [theme]);

  return (
    <ThemeContext.Provider
      value={{ theme }}
    >
      {children}
    </ThemeContext.Provider>
  );
}