import { router } from "expo-router";
import { useCallback, useState } from "react";
import { useApplication } from "./useApplication";
import { FeedPost, User } from "../types";

export function usePostActions(me: User | null) {
  const { applyOrHire, negotiate } = useApplication(me);
  const [pendingApply, setPendingApply] = useState<FeedPost | null>(null);
  const [pendingNegotiate, setPendingNegotiate] = useState<FeedPost | null>(
    null,
  );

  /** Pass this straight to PostCard's onAction prop. */
  const onAction = useCallback((post: FeedPost) => {
    if (post.postType === "job") setPendingApply(post);
    else setPendingNegotiate(post);
  }, []);

  const confirmApply = useCallback(async () => {
    if (!pendingApply) return;
    const post = pendingApply;
    setPendingApply(null);
    try {
      const conversationId = await applyOrHire(post);
      router.push(`/chat/${conversationId}` as any);
    } catch (err) {
      console.log("Apply error:", err);
    }
  }, [pendingApply, applyOrHire]);

  const sendNegotiation = useCallback(
    async (note: string) => {
      if (!pendingNegotiate) return;
      const post = pendingNegotiate;
      setPendingNegotiate(null);
      try {
        const conversationId = await negotiate(post, note);
        router.push(`/chat/${conversationId}` as any);
      } catch (err) {
        console.log("Negotiate error:", err);
      }
    },
    [pendingNegotiate, negotiate],
  );

  return {
    onAction,
    pendingApply,
    confirmApply,
    cancelApply: () => setPendingApply(null),
    pendingNegotiate,
    sendNegotiation,
    cancelNegotiate: () => setPendingNegotiate(null),
  };
}
