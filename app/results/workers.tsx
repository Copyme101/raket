import { router, useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, FlatList } from "react-native";
import { workerPostsApi } from "../../src/api";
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
import { WorkerPost } from "../../src/types";

export default function WorkerResultsScreen() {
  const { query = "" } = useLocalSearchParams<{ query?: string }>();
  const { user } = useAuthContext();
  const postActions = usePostActions(user);
  const [posts, setPosts] = useState<WorkerPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        setPosts(
          query
            ? await workerPostsApi.search(query)
            : await workerPostsApi.suggested(),
        );
      } finally {
        setLoading(false);
      }
    })();
  }, [query]);

  return (
    <ScreenContainer>
      <TopBar
        title={query ? `Workers: "${query}"` : "Suggested Workers"}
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
          data={posts}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => (
            <PostCard post={item} onAction={postActions.onAction} />
          )}
          contentContainerStyle={{ paddingVertical: spacing.lg }}
          ListEmptyComponent={<EmptyState message="No workers found." />}
        />
      )}

      <PostActionModals {...postActions} />
    </ScreenContainer>
  );
}
