import axios from "axios";
import { API_BASE_URL, API_TIMEOUT_MS } from "@/constants/api";

/**
 * Single shared axios instance. Every service imports this rather than
 * calling `axios` directly, so auth headers, base URL, and interceptors
 * stay in one place once the backend exists.
 */
export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT_MS,
  headers: {
    "Content-Type": "application/json",
  },
});