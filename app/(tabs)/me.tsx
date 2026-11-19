import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import ActivityFeed from "../../src/components/feed/ActivityFeed";
import AvailabilityGrid from "../../src/components/profile/AvailabilityGrid";
import ProfileHeader from "../../src/components/profile/ProfileHeader";
import ReviewsList from "../../src/components/profile/ReviewsList";
import SkillsEditor from "../../src/components/profile/SkillsEditor";
import {
  BottomNav,
  PostActionModals,
  ScreenContainer,
  TopBar,
} from "../../src/components/ui";
import { useProfile } from "../../src/hooks/useProfile";
import { usePostActions } from "../../src/hooks/usePostActions";
import { colors, spacing, typography } from "../../src/theme/theme";
import { useAuthContext } from "../../src/context/AuthContext";

export default function ProfileScreen() {
  const { logout } = useAuthContext();
  const {
    user,
    reviews,
    activities,
    refreshing,
    refresh,
    saveSkills,
    saveLocation,
    saveAvailability,
    useCurrentLocationCoordinates,
  } = useProfile();
  const postActions = usePostActions(user);
  const [editingLocation, setEditingLocation] = useState(false);
  const [locationDraft, setLocationDraft] = useState(user?.location || "");

  if (!user) {
    return (
      <ScreenContainer style={styles.centered}>
        <ActivityIndicator size="large" color={colors.primary} />
      </ScreenContainer>
    );
  }

  const submitLocation = async () => {
    await saveLocation(locationDraft);
    setEditingLocation(false);
  };

  return (
    <ScreenContainer>
      <TopBar
        title=""
        rightIcons={[
          {
            icon: "log-out-outline",
            onPress: async () => {
              await logout();
              router.replace("/login");
            },
          },
        ]}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={refresh}
            colors={[colors.primary]}
          />
        }
        contentContainerStyle={{ paddingBottom: 24 }}
      >
        <ProfileHeader
          name={user.name}
          location={user.location}
          jobsDone={user.jobsDone}
          workerRating={user.workerRating}
          jobCompletion={user.jobCompletion}
          hires={user.hires}
          clientRating={user.clientRating}
          transactionCompletion={user.transactionCompletion}
        />

        <View style={styles.section}>
          <View style={styles.rowHeader}>
            <Text style={styles.sectionTitle}>LOCATION</Text>
            <TouchableOpacity onPress={() => setEditingLocation((s) => !s)}>
              <Ionicons
                name="create-outline"
                size={18}
                color={colors.primary}
              />
            </TouchableOpacity>
          </View>
          {editingLocation ? (
            <View style={styles.locationEditRow}>
              <TextInput
                style={styles.locationInput}
                value={locationDraft}
                onChangeText={setLocationDraft}
                placeholder="Your location"
                placeholderTextColor={colors.textMuted}
              />
              <TouchableOpacity
                style={styles.iconBtn}
                onPress={useCurrentLocationCoordinates}
              >
                <Ionicons
                  name="locate-outline"
                  size={18}
                  color={colors.primary}
                />
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveBtn} onPress={submitLocation}>
                <Text style={styles.saveBtnText}>Save</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <Text style={styles.value}>{user.location || "Not set"}</Text>
          )}
        </View>

        <View style={styles.section}>
          <SkillsEditor
            skills={user.skills}
            onAdd={(s) => saveSkills([...user.skills, s])}
            onRemove={(s) => saveSkills(user.skills.filter((x) => x !== s))}
          />
        </View>

        <View style={styles.section}>
          <AvailabilityGrid
            availability={user.availability}
            onChange={saveAvailability}
          />
        </View>

        <View style={styles.section}>
          <ReviewsList reviews={reviews} />
        </View>

        <View style={styles.section}>
          <ActivityFeed
            activities={activities}
            onAction={postActions.onAction}
          />
        </View>
      </ScrollView>

      <BottomNav active="profile" />

      <PostActionModals {...postActions} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  centered: { alignItems: "center", justifyContent: "center" },
  section: { paddingHorizontal: spacing.lg, marginTop: spacing.xl },
  rowHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.xs,
  },
  sectionTitle: {
    fontFamily: typography.fontFamily.bold,
    fontSize: typography.size.sm,
    color: colors.textMuted,
    letterSpacing: 0.5,
  },
  value: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.size.md,
    color: colors.text,
  },
  locationEditRow: {
    flexDirection: "row",
    gap: spacing.sm,
    alignItems: "center",
  },
  locationInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    fontFamily: typography.fontFamily.regular,
    color: colors.text,
  },
  iconBtn: { padding: spacing.sm },
  saveBtn: {
    backgroundColor: colors.primary,
    borderRadius: 10,
    paddingHorizontal: spacing.md,
    justifyContent: "center",
  },
  saveBtnText: {
    color: colors.white,
    fontFamily: typography.fontFamily.bold,
    fontSize: typography.size.sm,
  },
});
