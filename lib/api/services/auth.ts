import { fetcher } from "../client";
import type { LoginRequest, LoginResponse } from "../types";

export const authService = {
  login: (credentials: LoginRequest) =>
    fetcher<LoginResponse>("/auth/login", {
      method: "POST",
      data: credentials,
    }),
};
