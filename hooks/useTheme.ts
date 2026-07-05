"use client";

import { useEffect } from "react";
import { useThemeStore } from "@/zustand/themestore";

/**
 * The app ships dark-only for v1 (per design brief), but this hook exists
 * so Settings > Theme has something real to control and future light-mode
 * support only requires filling in the "light" branch below.
 */
export function useTheme() {
  const { theme, setTheme } = useThemeStore();

  useEffect(() => {
    const root = document.documentElement;
    
    const updateTheme = () => {
      root.classList.remove("dark", "light");
      if (theme === "system") {
        const isDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        root.classList.add(isDark ? "dark" : "light");
      } else {
        root.classList.add(theme);
      }
    };

    updateTheme();

    if (theme === "system") {
      const media = window.matchMedia("(prefers-color-scheme: dark)");
      const listener = () => updateTheme();
      media.addEventListener("change", listener);
      return () => media.removeEventListener("change", listener);
    }
  }, [theme]);

  return { theme, setTheme };
}