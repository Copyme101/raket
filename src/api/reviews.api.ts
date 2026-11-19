import { apiRequest } from "./client";

export type Review = {
  _id: string;
  reviewer: { _id: string; name: string };
  job: string;
  jobRef?: string | null;
  review: string;
  rating: number;
  revieweeRole: "worker" | "client";
  createdAt: string;
};

export type SubmitReviewPayload = {
  revieweeId: string;
  job: string;
  jobRef?: string;
  review?: string;
  rating: number;
  revieweeRole: "worker" | "client";
};

export const reviewsApi = {
  submit: (payload: SubmitReviewPayload) =>
    apiRequest<{ message: string }>("/reviews", {
      method: "POST",
      body: payload,
    }),

  forUser: (userId: string) =>
    apiRequest<Review[]>(`/reviews/user/${userId}`, { auth: false }),

  checkReviewed: (revieweeId: string, jobRef: string) =>
    apiRequest<{ reviewed: boolean }>(
      `/reviews/check?revieweeId=${revieweeId}&jobRef=${jobRef}`,
    ),
};
