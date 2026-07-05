import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge conditional class names, then resolve conflicting Tailwind
 * utilities (e.g. `px-2` vs `px-4`) so the last one wins deterministically.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}