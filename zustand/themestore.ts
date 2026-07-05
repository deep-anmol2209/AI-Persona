import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ThemeMode } from "@/constants/theme";
import { STORAGE_THEME_KEY } from "@/constants/theme";

interface ThemeStoreState {
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
}

/**
 * Kept separate from `chatStore` because theme is app-wide (read by the
 * navbar, settings page, and root layout) rather than scoped to the chat
 * feature. Persisted so a refresh doesn't flash the wrong theme.
 */
export const useThemeStore = create<ThemeStoreState>()(
  persist(
    (set) => ({
      theme: "dark",
      setTheme: (theme) => set({ theme }),
    }),
    { name: STORAGE_THEME_KEY }
  )
);