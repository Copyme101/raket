import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { colors, spacing, typography } from "../../theme/theme";
import { FeedPost } from "../../types";
import { EmptyState } from "../ui";
import PostCard from "./PostCard";

type Activity = { _id: string; post: FeedPost | null };

export default function ActivityFeed({
  activities,
  onAction,
}: {
  activities: Activity[];
  onAction: (post: FeedPost) => void;
}) {
  return (
    <View>
      <Text style={styles.sectionTitle}>ACTIVITY FEED</Text>
      {activities.length === 0 ? (
        <EmptyState message="No activity yet." />
      ) : (
        activities.map(
          (activity) =>
            activity.post && (
              <PostCard
                key={activity._id}
                post={activity.post}
                onAction={onAction}
              />
            ),
        )
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    fontFamily: typography.fontFamily.bold,
    fontSize: typography.size.sm,
    color: colors.textMuted,
    letterSpacing: 0.5,
    marginBottom: spacing.sm,
  },
});
