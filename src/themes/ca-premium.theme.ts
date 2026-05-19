import type { ThemeConfig } from "@/types/theme.types";

export const caPremiumTheme: ThemeConfig = {
  name: "caPremium",

  colors: {
    primary: "#0F172A",
    secondary: "#111827",
    accent: "#D4AF37",

    background: "#FFFFFF",
    surface: "#F8FAFC",

    text: "#111827",
    muted: "#6B7280",

    border: "#E5E7EB",
  },

  fonts: {
    heading: "'Playfair Display', serif",
    body: "'Inter', sans-serif",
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