import { apiRequest } from "./client";

export const trendingApi = {
  record: (keyword: string) => apiRequest<{ message: string }>("/trending", { method: "POST", body: { keyword }, auth: false }),
  top: () => apiRequest<string[]>("/trending", { auth: false }),
};
