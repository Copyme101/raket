import { router, useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, FlatList } from "react-native";
import { jobsApi } from "../../src/api";
import PostCard from "../../src/components/feed/PostCard";
import {
  EmptyState,
  PostActionModals,
  ScreenContainer,
  TopBar,
} from "../../src/components/ui";
import { useAuthContext } from "../../src/context/AuthContext";
import { usePostActions } from "../../src/hooks/usePostActions";
import { colors, spacing } from "../../src/theme/theme";
import { Job } from "../../src/types";

export default function JobResultsScreen() {
  const { query = "" } = useLocalSearchParams<{ query?: string }>();
  const { user } = useAuthContext();
  const postActions = usePostActions(user);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        setJobs(
          query ? await jobsApi.search(query) : await jobsApi.suggested(),
        );
      } finally {
        setLoading(false);
      }
    })();
  }, [query]);

  return (
    <ScreenContainer>
      <TopBar
        title={query ? `Jobs: "${query}"` : "Suggested Jobs"}
        leftIcon={{ icon: "arrow-back-outline", onPress: () => router.back() }}
      />

      {loading ? (
        <ActivityIndicator
          size="large"
          color={colors.primary}
          style={{ marginTop: 30 }}
        />
      ) : (
        <FlatList
          data={jobs}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => (
            <PostCard post={item} onAction={postActions.onAction} />
          )}
          contentContainerStyle={{ paddingVertical: spacing.lg }}
          ListEmptyComponent={<EmptyState message="No jobs found." />}
        />
      )}

      <PostActionModals {...postActions} />
    </ScreenContainer>
  );
}
