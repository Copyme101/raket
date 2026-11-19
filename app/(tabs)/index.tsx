import { useFocusEffect } from "expo-router";
import { router } from "expo-router";
import React, { useCallback, useState } from "react";
import { ActivityIndicator, FlatList, Text } from "react-native";
import PostCard from "../../src/components/feed/PostCard";
import {
  BottomNav,
  EmptyState,
  PostActionModals,
  ScreenContainer,
  SideMenu,
  TopBar,
} from "../../src/components/ui";
import { useAuthContext } from "../../src/context/AuthContext";
import { useFeed } from "../../src/hooks/useFeed";
import { usePostActions } from "../../src/hooks/usePostActions";
import { colors } from "../../src/theme/theme";

export default function HomeScreen() {
  const { user, logout } = useAuthContext();
  const { posts, loading, loadingMore, refreshing, refresh, reload, loadMore } =
    useFeed();
  const postActions = usePostActions(user);
  const [menuVisible, setMenuVisible] = useState(false);

  // Re-fetch whenever this tab regains focus, so a job marked completed in chat (or
  // any other status change) shows up here without needing a manual pull-to-refresh.
  useFocusEffect(
    useCallback(() => {
      reload();
    }, [reload]),
  );

  const handleLogout = async () => {
    await logout();
    router.replace("/login");
  };

  return (
    <ScreenContainer>
      <TopBar
        leftIcon={{ icon: "menu-outline", onPress: () => setMenuVisible(true) }}
        rightIcons={[
          { icon: "add-circle-outline", onPress: () => router.push("/post") },
          { icon: "notifications-outline" },
          {
            icon: "chatbubble-ellipses-outline",
            onPress: () => router.push("/messages"),
          },
        ]}
      />

      {loading ? (
        <ActivityIndicator
          size="large"
          color={colors.primary}
          style={{ marginTop: 30 }}
        />
      ) : (
        <FlatList
          refreshing={refreshing}
          onRefresh={refresh}
          data={posts}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => (
            <PostCard post={item} onAction={postActions.onAction} />
          )}
          contentContainerStyle={{ paddingTop: 12, paddingBottom: 24 }}
          onEndReached={loadMore}
          onEndReachedThreshold={0.5}
          ListFooterComponent={
            loadingMore ? (
              <ActivityIndicator size="small" color={colors.primary} />
            ) : null
          }
          ListEmptyComponent={<EmptyState message="No posts yet!" />}
        />
      )}

      <BottomNav active="home" />

      <SideMenu
        visible={menuVisible}
        onClose={() => setMenuVisible(false)}
        user={user}
        onOpenSettings={() => router.push("/settings")}
        onLogout={handleLogout}
      />

      <PostActionModals {...postActions} />
    </ScreenContainer>
  );
}
