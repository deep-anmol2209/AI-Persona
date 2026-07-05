import { format, formatDistanceToNowStrict, isToday, isYesterday } from "date-fns";

/** Timestamp under a single message bubble, e.g. "3:42 PM". */
export function formatMessageTime(iso: string): string {
  return format(new Date(iso), "h:mm a");
}

/** Relative label for sidebar history groups, e.g. "2h ago". */
export function formatRelativeTime(iso: string): string {
  return formatDistanceToNowStrict(new Date(iso), { addSuffix: true });
}

/** Groups conversations by day for the sidebar list ("Today", "Yesterday", date). */
export function formatDayLabel(iso: string): string {
  const date = new Date(iso);
  if (isToday(date)) return "Today";
  if (isYesterday(date)) return "Yesterday";
  return format(date, "MMM d, yyyy");
}