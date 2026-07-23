import { createContext, useContext, useLayoutEffect, useMemo } from "react";
import type { ReactNode } from "react";
import type { ThemeName, ZmanimDay } from "../types/zmanim";
import { selectTheme } from "./selectTheme";
import { THEME_TOKENS } from "./tokens";

const ThemeNameContext = createContext<ThemeName>("kodesh");

export function useThemeName(): ThemeName {
  return useContext(ThemeNameContext);
}

interface ThemeProviderProps {
  zmanimDay: ZmanimDay | null;
  now: Date;
  themeOverride?: ThemeName;
  children: ReactNode;
}

export function ThemeProvider({ zmanimDay, now, themeOverride, children }: ThemeProviderProps) {
  const activeTheme = useMemo(() => selectTheme(zmanimDay, now, themeOverride), [zmanimDay, now, themeOverride]);

  useLayoutEffect(() => {
    const tokens = THEME_TOKENS[activeTheme];
    const root = document.documentElement.style;
    for (const [key, value] of Object.entries(tokens.colors)) {
      root.setProperty(`--color-${key}`, value);
    }
    root.setProperty("--font-display", tokens.fonts.display);
    root.setProperty("--font-headline", tokens.fonts.headline);
    root.setProperty("--font-body", tokens.fonts.body);
    root.setProperty("--font-label", tokens.fonts.label);
  }, [activeTheme]);

  return <ThemeNameContext.Provider value={activeTheme}>{children}</ThemeNameContext.Provider>;
}
