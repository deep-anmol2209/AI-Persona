"use client";

import { useEffect, useState } from "react";

/**
 * Cycles a dot count (1 → 2 → 3 → 1…) for the "thinking" indicator.
 * Kept as a hook rather than pure CSS animation so components can also
 * read `dotCount` to drive an accessible live-region label.
 */


export function useTypingAnimation(active: boolean, intervalMs = 400) {
  const [dotCount, setDotCount] = useState(1);

  useEffect(() => {
    if (!active) return;

    const id = setInterval(() => {
      setDotCount((count) => (count % 3) + 1);
    }, intervalMs);

    return () => clearInterval(id);
  }, [active, intervalMs]);

  return active ? dotCount : 1;
}