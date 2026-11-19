import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { colors, radius, spacing, typography } from "../../theme/theme";
import { Message } from "../../types";

export default function MessageBubble({ message, isMe }: { message: Message; isMe: boolean }) {
  return (
    <View style={[styles.wrapper, isMe ? styles.wrapperMe : styles.wrapperThem]}>
      <View style={[styles.bubble, isMe ? styles.bubbleMe : styles.bubbleThem]}>
        <Text style={[styles.text, isMe ? styles.textMe : styles.textThem]}>{message.content}</Text>
      </View>
      <Text style={[styles.time, isMe ? styles.timeMe : styles.timeThem]}>
        {new Date(message.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginBottom: spacing.sm, maxWidth: "80%" },
  wrapperMe: { alignSelf: "flex-end", alignItems: "flex-end" },
  wrapperThem: { alignSelf: "flex-start", alignItems: "flex-start" },
  bubble: { borderRadius: radius.lg, paddingVertical: spacing.sm, paddingHorizontal: spacing.md },
  bubbleMe: { backgroundColor: colors.primary, borderBottomRightRadius: radius.sm },
  bubbleThem: { backgroundColor: colors.surfaceAlt, borderBottomLeftRadius: radius.sm },
  text: { fontSize: typography.size.md, fontFamily: typography.fontFamily.regular },
  textMe: { color: colors.white },
  textThem: { color: colors.text },
  time: { fontSize: typography.size.xs, color: colors.textMuted, marginTop: 2 },
  timeMe: { textAlign: "right" },
  timeThem: { textAlign: "left" },
});
