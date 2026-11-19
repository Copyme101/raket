import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { colors, radius, spacing, typography } from "../../theme/theme";
import { Avatar } from "../ui";

type ProfileStatsProps = {
  name: string;
  location?: string;
  jobsDone: number;
  workerRating: number;
  jobCompletion: number;
  hires: number;
  clientRating: number;
  transactionCompletion: number;
};

export default function ProfileHeader({
  name,
  location,
  jobsDone,
  workerRating,
  jobCompletion,
  hires,
  clientRating,
  transactionCompletion,
}: ProfileStatsProps) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.avatarWrap}>
        <Avatar name={name} size={88} />
      </View>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.location}>{location || "No location set"}</Text>

      <View style={styles.statsBlock}>
        <Text style={styles.statsBlockLabel}>As a Worker</Text>
        <View style={styles.statsRow}>
          <Stat label="Jobs Done" value={String(jobsDone)} />
          <Stat label="Rating" value={workerRating.toFixed(1)} />
          <Stat label="Completion" value={`${jobCompletion}%`} />
        </View>
      </View>

      <View style={styles.statsBlock}>
        <Text style={styles.statsBlockLabel}>As a Client</Text>
        <View style={styles.statsRow}>
          <Stat label="Hires" value={String(hires)} />
          <Stat label="Rating" value={clientRating.toFixed(1)} />
          <Stat label="Completion" value={`${transactionCompletion}%`} />
        </View>
      </View>
    </View>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: "center",
    paddingTop: spacing.xxl,
    paddingBottom: spacing.lg,
  },
  avatarWrap: {
    borderWidth: 3,
    borderColor: colors.surface,
    borderRadius: 999,
    marginTop: -50,
  },
  name: {
    fontFamily: typography.fontFamily.bold,
    fontSize: typography.size.xl,
    color: colors.text,
    marginTop: spacing.sm,
  },
  location: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.size.sm,
    color: colors.textMuted,
  },
  statsBlock: { width: "90%", marginTop: spacing.md },
  statsBlockLabel: {
    fontFamily: typography.fontFamily.bold,
    fontSize: typography.size.xs,
    color: colors.textMuted,
    letterSpacing: 0.5,
    marginBottom: spacing.xs,
    marginLeft: spacing.xs,
  },
  statsRow: {
    flexDirection: "row",
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.lg,
    paddingVertical: spacing.md,
    justifyContent: "space-around",
  },
  stat: { alignItems: "center" },
  statValue: {
    fontFamily: typography.fontFamily.bold,
    fontSize: typography.size.lg,
    color: colors.primaryDark,
  },
  statLabel: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.size.xs,
    color: colors.textMuted,
  },
});
