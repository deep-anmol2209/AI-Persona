/**
 * Mirrors the CSS custom properties in `styles/globals.css` for the rare
 * cases JS needs a color value directly (e.g. passing a hex into an SVG
 * `fill`). Keep these two files in sync manually — they intentionally do
 * not import from each other since one is CSS and one is TS.
 */
export const THEME_COLORS = {
  bg: "#0a0a0c",
  surface: "#131316",
  surfaceElevated: "#1b1b1f",
  border: "#26262b",
  textPrimary: "#ededef",
  textSecondary: "#9c9ca6",
  textMuted: "#6c6c74",
  accent: "#e8a33d",
  danger: "#e5484d",
  success: "#4fbf7a",
} as const;

export const STORAGE_THEME_KEY = "persona-chat:theme";

export type ThemeMode = "dark" | "light" | "system";