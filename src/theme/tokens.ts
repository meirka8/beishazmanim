import type { ThemeName } from "../types/zmanim";

export interface ThemeColors {
  surface: string;
  "surface-dim": string;
  "surface-bright": string;
  "surface-container-lowest": string;
  "surface-container-low": string;
  "surface-container": string;
  "surface-container-high": string;
  "surface-container-highest": string;
  "on-surface": string;
  "on-surface-variant": string;
  outline: string;
  "outline-variant": string;
  primary: string;
  "on-primary": string;
  "primary-container": string;
  "on-primary-container": string;
  secondary: string;
  "on-secondary": string;
  "secondary-container": string;
  "on-secondary-container": string;
  tertiary: string;
  "on-tertiary": string;
  "tertiary-container": string;
  "on-tertiary-container": string;
}

export interface ThemeFonts {
  display: string;
  headline: string;
  body: string;
  label: string;
}

export interface ThemeTokens {
  name: ThemeName;
  labelHe: string;
  colors: ThemeColors;
  fonts: ThemeFonts;
}

/** Ported from common/stitch_hebrew_shul_zmanim_display/kodesh_high_contrast_display/DESIGN.md */
const KODESH_COLORS: ThemeColors = {
  surface: "#131315",
  "surface-dim": "#131315",
  "surface-bright": "#39393b",
  "surface-container-lowest": "#0e0e10",
  "surface-container-low": "#1c1b1d",
  "surface-container": "#201f21",
  "surface-container-high": "#2a2a2c",
  "surface-container-highest": "#353437",
  "on-surface": "#e5e1e4",
  "on-surface-variant": "#d0c6ab",
  outline: "#999077",
  "outline-variant": "#4d4732",
  primary: "#fff6df",
  "on-primary": "#3a3000",
  "primary-container": "#ffd700",
  "on-primary-container": "#705e00",
  secondary: "#c6c6c7",
  "on-secondary": "#2f3131",
  "secondary-container": "#454747",
  "on-secondary-container": "#b4b5b5",
  tertiary: "#f8f5ff",
  "on-tertiary": "#1b247f",
  "tertiary-container": "#d5d7ff",
  "on-tertiary-container": "#4d56b0",
};

/** Ported from common/stitch_hebrew_shul_zmanim_display/aurelian_shabbat/DESIGN.md */
const AURELIAN_COLORS: ThemeColors = {
  surface: "#18120d",
  "surface-dim": "#18120d",
  "surface-bright": "#3f3832",
  "surface-container-lowest": "#130d08",
  "surface-container-low": "#211a15",
  "surface-container": "#251e19",
  "surface-container-high": "#302923",
  "surface-container-highest": "#3b332d",
  "on-surface": "#ede0d7",
  "on-surface-variant": "#d0c5b2",
  outline: "#98907e",
  "outline-variant": "#4d4637",
  primary: "#fff5e3",
  "on-primary": "#3d2e00",
  "primary-container": "#f9d678",
  "on-primary-container": "#755b03",
  secondary: "#f1bf5f",
  "on-secondary": "#412d00",
  "secondary-container": "#855f00",
  "on-secondary-container": "#ffe0ad",
  tertiary: "#fff4ed",
  "on-tertiary": "#412c18",
  "tertiary-container": "#f6d3b6",
  "on-tertiary-container": "#735a43",
};

export const THEME_TOKENS: Record<ThemeName, ThemeTokens> = {
  kodesh: {
    name: "kodesh",
    labelHe: "יום חול",
    colors: KODESH_COLORS,
    fonts: {
      display: "'Heebo', sans-serif",
      headline: "'Heebo', sans-serif",
      body: "'Assistant', sans-serif",
      label: "'Assistant', sans-serif",
    },
  },
  aurelian: {
    name: "aurelian",
    labelHe: "שבת ויום טוב",
    colors: AURELIAN_COLORS,
    fonts: {
      display: "'Frank Ruhl Libre', serif",
      headline: "'Frank Ruhl Libre', serif",
      body: "'Assistant', sans-serif",
      label: "'Heebo', sans-serif",
    },
  },
};
