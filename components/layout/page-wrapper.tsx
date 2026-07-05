"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

/** Wraps a page's content with a subtle, consistent entrance animation. */
export function PageWrapper({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="min-h-dvh"
    >
      {children}
    </motion.div>
  );
}