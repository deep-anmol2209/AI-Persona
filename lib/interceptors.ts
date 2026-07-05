import type { AxiosError } from "axios";
import { apiClient } from "./axios";
import type { ApiError } from "@/types/api";

/**
 * Registers interceptors on the shared client. Call `registerInterceptors()`
 * once at app startup (see `app/layout.tsx`). Splitting this from
 * `axios.ts` keeps the instance importable without side effects, which
 * matters for testing.
 */
export function registerInterceptors(): void {
  apiClient.interceptors.request.use((config) => {
    // Placeholder: attach an auth token once authentication exists.
    // const token = getAuthToken();
    // if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  });

  apiClient.interceptors.response.use(
    (response) => response,
    (error: AxiosError<{ message?: string; code?: string }>) => {
      const normalized: ApiError = {
        status: error.response?.status ?? 0,
        code: error.response?.data?.code ?? "UNKNOWN_ERROR",
        message:
          error.response?.data?.message ??
          error.message ??
          "Something went wrong. Please try again.",
      };
      return Promise.reject(normalized);
    }
  );
}