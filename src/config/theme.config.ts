import type { ThemeConfig } from "@/types/theme.types";

export const defaultTheme: ThemeConfig = {
  name: "Default",

  colors: {
    primary: "#0F172A",
    secondary: "#1E293B",
    accent: "#CBA35C",

    background: "#FFFFFF",
    surface: "#F8FAFC",

    text: "#0F172A",
    muted: "#64748B",

    border: "#E2E8F0",
  },

  fonts: {
    heading: "Inter, sans-serif",
    body: "Inter, sans-serif",
  },

  radius: {
    sm: "8px",
    md: "12px",
    lg: "20px",
  },

  shadows: {
    card:
      "0 10px 30px rgba(15, 23, 42, 0.08)",
  },
};