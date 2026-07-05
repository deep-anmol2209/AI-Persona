/**
 * Base URL and endpoint path constants consumed by `lib/api/endpoints.ts`.
 * Kept separate from that file because constants are pure data (safe to
 * import anywhere, including client components) while `endpoints.ts` also
 * wires them to the axios instance.
 */
export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:4000/api";

export const API_TIMEOUT_MS = 20000;

export const API_PATHS = {
  conversations: "/conversations",
  conversation: (id: string) => `/conversation/${id}`,
  chat: "/chat",
  personas: "/personas",
} as const;