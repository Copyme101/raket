import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { colors, radius, spacing, typography } from "../../theme/theme";
import Button from "../ui/Button";

type ReviewPromptProps = {
  otherUserName?: string;
  onSubmit: (rating: number, reviewText: string) => Promise<void>;
};

export default function ReviewPrompt({
  otherUserName,
  onSubmit,
}: ReviewPromptProps) {
  const [rating, setRating] = useState(0);
  const [text, setText] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const submit = async () => {
    if (rating < 1 || submitting) return;
    setSubmitting(true);
    try {
      await onSubmit(rating, text);
      setRating(0);
      setText("");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <View style={styles.card}>
      <Text style={styles.title}>
        {otherUserName
          ? `Rate your experience with ${otherUserName}`
          : "Rate your experience"}
      </Text>

      <View style={styles.starsRow}>
        {[1, 2, 3, 4, 5].map((star) => (
          <TouchableOpacity
            key={star}
            onPress={() => setRating(star)}
            hitSlop={6}
          >
            <Ionicons
              name={star <= rating ? "star" : "star-outline"}
              size={32}
              color={star <= rating ? colors.warning : colors.textDisabled}
              style={styles.star}
            />
          </TouchableOpacity>
        ))}
      </View>

      <TextInput
        style={styles.input}
        placeholder="Leave a message (optional)"
        placeholderTextColor={colors.textMuted}
        value={text}
        onChangeText={setText}
        multiline
      />
      <Button
        label="Submit review"
        onPress={submit}
        disabled={rating < 1}
        loading={submitting}
        fullWidth
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.primaryTint,
    borderWidth: 1,
    borderColor: colors.primaryLight,
    borderRadius: radius.lg,
    padding: spacing.lg,
    margin: spacing.lg,
  },
  title: {
    fontFamily: typography.fontFamily.bold,
    fontSize: typography.size.md,
    color: colors.primaryDark,
    marginBottom: spacing.sm,
  },
  starsRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: spacing.md,
  },
  star: { marginHorizontal: 4 },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    minHeight: 70,
    textAlignVertical: "top",
    backgroundColor: colors.surface,
    fontFamily: typography.fontFamily.regular,
    color: colors.text,
    marginBottom: spacing.md,
  },
});
