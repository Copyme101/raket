import { Availability, User } from "../types";
import { apiRequest } from "./client";

export const usersApi = {
  getById: (id: string) => apiRequest<User>(`/users/${id}`, { auth: false }),

  search: (query: string) =>
    apiRequest<User[]>(`/users/search?query=${encodeURIComponent(query)}`, { auth: false }),

  updateCoordinates: (latitude: number, longitude: number) =>
    apiRequest<User>("/users/coordinates", { method: "PUT", body: { latitude, longitude } }),

  updateLocation: (location: string) =>
    apiRequest<User>("/users/location", { method: "PUT", body: { location } }),

  updateSkills: (skills: string[]) =>
    apiRequest<User>("/users/skills", { method: "PUT", body: { skills } }),

  updateAvailability: (availability: Availability) =>
    apiRequest<User>("/users/availability", { method: "PUT", body: { availability } }),

  getActivity: (userId: string) => apiRequest<any[]>(`/users/${userId}/activity`, { auth: false }),
};
