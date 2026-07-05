import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

/** Consistent max-width + horizontal padding wrapper for marketing sections. */
export function Container({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-6xl px-6 md:px-8", className)}>{children}</div>
  );
}