"use client";

import { motion } from "framer-motion";

/** Three pulsing dots shown inside a pending assistant bubble. */
export function ThinkingLoader() {
  return (
    <div className="flex items-center gap-1 py-1" role="status" aria-label="Assistant is thinking">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="h-1.5 w-1.5 rounded-full bg-[var(--color-text-muted)]"
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1.1, repeat: Infinity, delay: i * 0.15, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}