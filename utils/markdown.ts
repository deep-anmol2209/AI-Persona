/**
 * Small helpers that support `components/markdown/*`. Actual markdown
 * parsing/rendering is delegated to `react-markdown`; these are the bits
 * that library doesn't do for us.
 */

/** Best-effort language label for a fenced code block's header pill. */
export function normalizeCodeLanguage(className?: string): string {
  const match = /language-(\w+)/.exec(className ?? "");
  return match?.[1] ?? "text";
}

/** Strips markdown syntax for contexts that need plain text, e.g. sidebar previews. */
export function stripMarkdown(source: string): string {
  return source
    .replace(/```[\s\S]*?```/g, "")
    .replace(/[*_`#>~-]/g, "")
    .replace(/\[(.*?)\]\(.*?\)/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}