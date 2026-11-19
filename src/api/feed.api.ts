import { FeedPost } from "../types";
import { apiRequest } from "./client";

export const feedApi = {
  get: (page: number) => apiRequest<{ posts: FeedPost[]; hasMore: boolean; total: number }>(`/feed?page=${page}`),
};
