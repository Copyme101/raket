import { useCallback } from "react";
import { conversationsApi } from "../api";
import { FeedPost, User } from "../types";

/**
 * Starts (or reuses) a conversation with a job's owner and, if this is the
 * first time, attaches an "application" message carrying the applicant's
 * stats. Returns the conversation id to navigate to.
 */
export function useApplication(me: User | null) {
  const applyOrHire = useCallback(
    async (post: FeedPost): Promise<string> => {
      if (!me) throw new Error("Not signed in");

      const conversation = await conversationsApi.startOrGet(
        post.postedBy._id,
        post._id,
        undefined,
      );

      const existing = await conversationsApi.listMessages(conversation._id);
      const alreadyApplied = existing.some(
        (m) =>
          m.type === "application" &&
          m.applicationData?.jobDescription === post.description &&
          m.applicationData?.jobPay === post.pay,
      );

      if (!alreadyApplied) {
        await conversationsApi.sendMessage(conversation._id, {
          type: "application",
          content: "",
          applicationData: {
            skills: me.skills,
            jobsDone: me.jobsDone,
            rating: me.workerRating,
            jobCompletion: me.jobCompletion,
            availability: me.availability,
            jobDescription: post.description,
            jobSkills: post.skills,
            jobPay: post.pay,
            jobLocation: post.location,
            workerLocation: me.location,
          },
        });
      }

      return conversation._id;
    },
    [me],
  );

  /**
   * Starts (or reuses) a conversation with a worker-post's owner and sends a
   * "negotiation" message: the post's own details plus an optional free-text
   * note from the client (the "Employer's Info" section). The worker who owns
   * the post then Accepts it from the chat screen.
   */
  const negotiate = useCallback(
    async (post: FeedPost, note: string): Promise<string> => {
      if (!me) throw new Error("Not signed in");

      const conversation = await conversationsApi.startOrGet(
        post.postedBy._id,
        undefined,
        post._id,
      );

      await conversationsApi.sendMessage(conversation._id, {
        type: "negotiation",
        content: "",
        applicationData: {
          jobDescription: post.description,
          jobSkills: post.skills,
          jobPay: post.pay,
          jobLocation: post.location,
          employerNote: note,
        },
      });

      return conversation._id;
    },
    [me],
  );

  return { applyOrHire, negotiate };
}
