import { formatMessageTime } from "@/utils/form-date";

export function MessageTimestamp({ iso }: { iso: string }) {
  return (
    <time dateTime={iso} className="text-[11px] text-[var(--color-text-muted)]">
      {formatMessageTime(iso)}
    </time>
  );
}