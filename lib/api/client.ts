import axios, { AxiosError, type AxiosRequestConfig } from "axios";

import { getCookie } from "../auth";

export const API_BASE_URL = "/api";

export class ApiError extends Error {
  status?: number;
  data?: unknown;

  constructor(message: string, status?: number, data?: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
  }
}

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30_000,
});

apiClient.interceptors.request.use((config) => {
  const token = getCookie("access_token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    const status = error.response?.status;
    const data = error.response?.data;
    const message =
      getApiErrorMessage(data) ||
      error.response?.statusText ||
      error.message ||
      "API request failed";

    return Promise.reject(new ApiError(message, status, data));
  },
);

function getApiErrorMessage(data: unknown): string | undefined {
  if (!data || typeof data !== "object") return undefined;

  const payload = data as { message?: unknown; error?: unknown };

  if (typeof payload.message === "string") return payload.message;
  if (typeof payload.error === "string") return payload.error;

  return undefined;
}

export async function fetcher<T>(
  endpoint: string,
  config?: AxiosRequestConfig,
): Promise<T> {
  const response = await apiClient.request<T>({
    url: endpoint,
    ...config,
  });

  return response.data;
}
