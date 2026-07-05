import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

export function EmptyState({
  icon: Icon,
  title,
  description,
  children,
  compact = false,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  children?: ReactNode;
  compact?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center text-center",
        compact ? "gap-1.5 py-6" : "gap-3 py-16"
      )}
    >
      <Icon className={cn("text-[var(--color-text-muted)]", compact ? "h-5 w-5" : "h-8 w-8")} aria-hidden />
      <p className={cn("font-medium text-[var(--color-text-primary)]", compact ? "text-sm" : "text-lg")}>
        {title}
      </p>
      <p className={cn("max-w-xs text-[var(--color-text-muted)]", compact ? "text-xs" : "text-sm")}>
        {description}
      </p>
      {children}
    </div>
  );
}