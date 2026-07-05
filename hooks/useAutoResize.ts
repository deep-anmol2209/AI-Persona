"use client";

import { useEffect, type RefObject } from "react";

/**
 * Resizes a textarea to fit its content, capped at `maxHeightPx` (after
 * which it scrolls internally). Used by `ChatInput`'s auto-resize textarea.
 */
export function useAutoResize(
  ref: RefObject<HTMLTextAreaElement | null>,
  value: string,
  maxHeightPx = 200
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, maxHeightPx)}px`;
  }, [ref, value, maxHeightPx]);
}