import { router } from "expo-router";
import React from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import {
  Avatar,
  EmptyState,
  ScreenContainer,
  TopBar,
} from "../src/components/ui";
import { useAuthContext } from "../src/context/AuthContext";
import { useConversations } from "../src/hooks/useConversations";
import { colors, spacing, typography } from "../src/theme/theme";
import { getTimeAgo } from "../src/utils/format";

export default function MessagesScreen() {
  const { user } = useAuthContext();
  const { conversations, refreshing, refresh } = useConversations();

  return (
    <ScreenContainer>
      <TopBar
        title="Messages"
        leftIcon={{ icon: "arrow-back-outline", onPress: () => router.back() }}
      />

      <FlatList
        data={conversations}
        keyExtractor={(item) => item._id}
        refreshing={refreshing}
        onRefresh={refresh}
        contentContainerStyle={{ padding: spacing.lg }}
        ListEmptyComponent={
          <EmptyState
            icon="chatbubbles-outline"
            message="No conversations yet."
          />
        }
        renderItem={({ item }) => {
          const other =
            item.participants.find((p) => p._id !== user?._id) ||
            item.participants[0];
          return (
            <TouchableOpacity
              style={styles.row}
              onPress={() => router.push(`/chat/${item._id}` as any)}
            >
              <Avatar name={other?.name} size={48} />
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{other?.name}</Text>
                <Text style={styles.preview} numberOfLines={1}>
                  {item.lastMessage || "Say hello"}
                </Text>
              </View>
              <Text style={styles.time}>{getTimeAgo(item.lastMessageAt)}</Text>
            </TouchableOpacity>
          );
        }}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  name: {
    fontFamily: typography.fontFamily.bold,
    fontSize: typography.size.md,
    color: colors.text,
  },
  preview: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.size.sm,
    color: colors.textMuted,
  },
  time: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.size.xs,
    color: colors.textMuted,
  },
});
