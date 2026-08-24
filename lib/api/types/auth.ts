export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  message: string;
  data: {
    access_token: string;
    user: {
      id: number;
      email: string;
      role: string;
    };
  };
  errors: unknown;
}
