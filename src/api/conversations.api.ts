import { ApplicationData, Conversation, Message, MessageType } from "../types";
import { apiRequest } from "./client";

export const conversationsApi = {
  list: () => apiRequest<Conversation[]>("/conversations"),

  getById: (id: string) => apiRequest<Conversation>(`/conversations/${id}`),

  startOrGet: (recipientId: string, jobRef?: string, workerPostRef?: string) =>
    apiRequest<Conversation>("/conversations", { method: "POST", body: { recipientId, jobRef, workerPostRef } }),

  listMessages: (conversationId: string) => apiRequest<Message[]>(`/conversations/${conversationId}/messages`),

  sendMessage: (
    conversationId: string,
    payload: { type?: MessageType; content?: string; applicationData?: ApplicationData },
  ) =>
    apiRequest<Message>(`/conversations/${conversationId}/messages`, {
      method: "POST",
      body: payload,
    }),
};
