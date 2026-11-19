import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { colors, spacing, typography } from "../../theme/theme";
import { Avatar, EmptyState } from "../ui";

type Review = {
  _id: string;
  reviewer: { name: string };
  job: string;
  review: string;
  rating: number;
  createdAt: string;
};

function Stars({ rating }: { rating: number }) {
  return (
    <View style={styles.starsRow}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Ionicons
          key={star}
          name={star <= rating ? "star" : "star-outline"}
          size={13}
          color={star <= rating ? colors.warning : colors.textDisabled}
        />
      ))}
    </View>
  );
}

export default function ReviewsList({ reviews }: { reviews: Review[] }) {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? reviews : reviews.slice(0, 5);

  return (
    <View>
      <Text style={styles.sectionTitle}>REVIEWS</Text>
      {reviews.length === 0 ? (
        <EmptyState message="No reviews yet" />
      ) : (
        <>
          {visible.map((rev) => (
            <View key={rev._id} style={styles.card}>
              <Avatar name={rev.reviewer.name} size={36} />
              <View style={{ flex: 1 }}>
                <View style={styles.headerRow}>
                  <Text style={styles.name}>{rev.reviewer.name}</Text>
                  <Text style={styles.date}>
                    {new Date(rev.createdAt).toLocaleDateString()}
                  </Text>
                </View>
                <Stars rating={rev.rating} />
                <Text style={styles.job}>{rev.job}</Text>
                {rev.review ? (
                  <Text style={styles.text}>{rev.review}</Text>
                ) : null}
              </View>
            </View>
          ))}
          {reviews.length > 5 && (
            <TouchableOpacity
              onPress={() => setShowAll((s) => !s)}
              style={styles.seeMore}
            >
              <Text style={styles.seeMoreText}>
                {showAll ? "Show Less" : `See All ${reviews.length} Reviews`}
              </Text>
            </TouchableOpacity>
          )}
        </>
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
  card: { flexDirection: "row", gap: spacing.md, paddingVertical: spacing.sm },
  headerRow: { flexDirection: "row", justifyContent: "space-between" },
  name: {
    fontFamily: typography.fontFamily.bold,
    color: colors.text,
    fontSize: typography.size.sm,
  },
  date: {
    fontFamily: typography.fontFamily.regular,
    color: colors.textMuted,
    fontSize: typography.size.xs,
  },
  starsRow: { flexDirection: "row", gap: 1, marginVertical: 2 },
  job: {
    fontFamily: typography.fontFamily.regular,
    color: colors.primaryDark,
    fontSize: typography.size.xs,
  },
  text: {
    fontFamily: typography.fontFamily.regular,
    color: colors.textSecondary,
    fontSize: typography.size.sm,
  },
  seeMore: { alignItems: "center", paddingVertical: spacing.sm },
  seeMoreText: {
    color: colors.primary,
    fontFamily: typography.fontFamily.bold,
    fontSize: typography.size.sm,
  },
});
