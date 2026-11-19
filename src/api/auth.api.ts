import { User } from "../types";
import { apiRequest } from "./client";

export const authApi = {
  signup: (name: string, email: string, password: string) =>
    apiRequest<{ message: string }>("/auth/signup", { method: "POST", body: { name, email, password }, auth: false }),

  login: (email: string, password: string) =>
    apiRequest<{ token: string }>("/auth/login", { method: "POST", body: { email, password }, auth: false }),

  me: () => apiRequest<User>("/auth/me"),
};
