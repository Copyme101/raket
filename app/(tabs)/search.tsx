import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import PostCard from "../../src/components/feed/PostCard";
import {
  Avatar,
  BottomNav,
  EmptyState,
  PostActionModals,
  ScreenContainer,
} from "../../src/components/ui";
import { useAuthContext } from "../../src/context/AuthContext";
import { usePostActions } from "../../src/hooks/usePostActions";
import { useSearch } from "../../src/hooks/useSearch";
import { colors, radius, spacing, typography } from "../../src/theme/theme";
import { User } from "../../src/types";

export default function SearchScreen() {
  const { user } = useAuthContext();
  const postActions = usePostActions(user);
  const insets = useSafeAreaInsets();
  const {
    query,
    setQuery,
    history,
    trending,
    removeHistoryItem,
    clearHistory,
    submitSearch,
    hasSearched,
    peopleResults,
    jobResults,
    workerResults,
    suggestedJobs,
    suggestedWorkerPosts,
  } = useSearch();

  const renderPersonRow = (person: User) => (
    <TouchableOpacity
      key={person._id}
      style={styles.personRow}
      onPress={() => router.push(`/profile/${person._id}` as any)}
    >
      <Avatar name={person.name} size={44} />
      <View style={{ flex: 1 }}>
        <Text style={styles.personName}>{person.name}</Text>
        <Text style={styles.personLocation}>
          {person.location || "No location"}
        </Text>
      </View>
    </TouchableOpacity>
  );

  const noResults =
    peopleResults.length === 0 &&
    jobResults.length === 0 &&
    workerResults.length === 0;

  return (
    <ScreenContainer>
      <View style={[styles.searchBar, { paddingTop: insets.top + spacing.lg }]}>
        <View style={styles.inputRow}>
          <Ionicons name="search-outline" size={20} color={colors.textMuted} />
          <TextInput
            style={styles.input}
            placeholder="Search"
            placeholderTextColor={colors.textMuted}
            value={query}
            onChangeText={setQuery}
            onSubmitEditing={submitSearch}
            returnKeyType="search"
          />
        </View>
        <Text style={styles.hint}>Search by people, jobs, and skills</Text>
      </View>

      {!hasSearched ? (
        <ScrollView contentContainerStyle={{ paddingBottom: spacing.xxxl }}>
          {history.length > 0 && (
            <View style={styles.section}>
              <View style={styles.sectionHeaderRow}>
                <Text style={styles.sectionTitle}>Recent</Text>
                <TouchableOpacity onPress={clearHistory}>
                  <Text style={styles.clearText}>Clear</Text>
                </TouchableOpacity>
              </View>
              {history.map((item) => (
                <View key={item} style={styles.historyRow}>
                  <TouchableOpacity
                    style={styles.historyTextBtn}
                    onPress={() => setQuery(item)}
                  >
                    <Ionicons
                      name="time-outline"
                      size={16}
                      color={colors.textMuted}
                    />
                    <Text style={styles.historyText}>{item}</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => removeHistoryItem(item)}>
                    <Ionicons name="close" size={16} color={colors.textMuted} />
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          )}

          {trending.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Trending</Text>
              <View style={styles.trendingWrap}>
                {trending.map((item) => (
                  <TouchableOpacity
                    key={item}
                    style={styles.trendingChip}
                    onPress={() => setQuery(item)}
                  >
                    <Text style={styles.trendingText}>{item}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          {suggestedJobs.length > 0 && (
            <View>
              <Text style={styles.sectionTitle}>Suggested Jobs</Text>
              {suggestedJobs.slice(0, 5).map((job) => (
                <PostCard
                  key={job._id}
                  post={job}
                  onAction={postActions.onAction}
                />
              ))}
            </View>
          )}

          {suggestedWorkerPosts.length > 0 && (
            <View>
              <Text style={styles.sectionTitle}>Suggestion for You</Text>
              {suggestedWorkerPosts.slice(0, 5).map((post) => (
                <PostCard
                  key={post._id}
                  post={post}
                  onAction={postActions.onAction}
                />
              ))}
            </View>
          )}
        </ScrollView>
      ) : noResults ? (
        <EmptyState message="No results found." />
      ) : (
        <ScrollView contentContainerStyle={{ paddingBottom: spacing.xxxl }}>
          {peopleResults.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>People</Text>
              {peopleResults.map((person) => renderPersonRow(person))}
            </View>
          )}

          {jobResults.length > 0 && (
            <View>
              <Text style={styles.sectionTitle}>Jobs</Text>
              {jobResults.map((job) => (
                <PostCard
                  key={job._id}
                  post={job}
                  onAction={postActions.onAction}
                />
              ))}
            </View>
          )}

          {workerResults.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Workers</Text>
              {workerResults.map((worker) => renderPersonRow(worker))}
            </View>
          )}
        </ScrollView>
      )}

      <BottomNav active="search" />

      <PostActionModals {...postActions} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  searchBar: { padding: spacing.lg, paddingBottom: spacing.md },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.surface,
  },
  input: {
    flex: 1,
    paddingVertical: spacing.sm + 4,
    fontSize: typography.size.md,
    fontFamily: typography.fontFamily.regular,
    color: colors.text,
  },
  hint: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.size.sm,
    color: colors.textMuted,
    marginTop: spacing.sm,
  },
  section: { paddingHorizontal: spacing.lg, marginBottom: spacing.lg },
  sectionHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  sectionTitle: {
    fontFamily: typography.fontFamily.bold,
    fontSize: typography.size.sm,
    color: colors.textMuted,
    letterSpacing: 0.5,
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
    marginLeft: spacing.lg,
  },
  clearText: {
    color: colors.primary,
    fontFamily: typography.fontFamily.bold,
    fontSize: typography.size.sm,
  },
  historyRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: spacing.sm,
  },
  historyTextBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  historyText: {
    fontFamily: typography.fontFamily.regular,
    color: colors.text,
    fontSize: typography.size.sm,
  },
  trendingWrap: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm },
  trendingChip: {
    backgroundColor: colors.primaryTint,
    borderRadius: radius.pill,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
  },
  trendingText: {
    color: colors.primaryDark,
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.size.sm,
  },
  personRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  personName: {
    fontFamily: typography.fontFamily.bold,
    fontSize: typography.size.md,
    color: colors.text,
  },
  personLocation: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.size.sm,
    color: colors.textMuted,
  },
});
