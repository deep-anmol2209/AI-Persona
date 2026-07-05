"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

/** Wraps a single chat message with its entrance animation. */
export function MessageTransition({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
