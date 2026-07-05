/**
 * Single source of truth for internal paths. Import ROUTES instead of
 * hardcoding strings so a path rename only touches this file.
 */
export const ROUTES = {
  home: "/",
  chat: "/chat",
  chatWithId: (conversationId: string) => `/chat?c=${conversationId}`,
} as const;