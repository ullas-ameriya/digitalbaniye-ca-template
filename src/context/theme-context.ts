import { createContext } from "react";

import type { ThemeConfig } from "@/types/theme.types";

export interface ThemeContextValue {
  theme: ThemeConfig;
}

export const ThemeContext =
  createContext<ThemeContextValue | null>(
    null
  );