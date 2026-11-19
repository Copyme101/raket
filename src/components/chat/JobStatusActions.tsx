import React from "react";
import { StyleSheet, View } from "react-native";
import { spacing } from "../../theme/theme";
import Button from "../ui/Button";

type Role = "employer" | "employee";

type JobStatusActionsProps = {
  jobStatus: string | null;
  /** Has THIS viewer already made their own Done/Not-done call this round? */
  hasResolved: boolean;
  /** The current viewer's role in this transaction - determines button labels once taken. */
  role: Role;
  /** Can this viewer accept the pending request while the post is still open? */
  canAccept: boolean;
  acceptLabel: string;
  onAccept: () => void;
  onCancel: () => void;
  onComplete: () => void;
  onNotCompleted: () => void;
};

export default function JobStatusActions({
  jobStatus,
  hasResolved,
  role,
  canAccept,
  acceptLabel,
  onAccept,
  onCancel,
  onComplete,
  onNotCompleted,
}: JobStatusActionsProps) {
  const isTaken =
    jobStatus === "taken" ||
    jobStatus === "completed" ||
    jobStatus === "not_completed";

  if (isTaken) {
    // Both sides get their own row here, independently - one side resolving
    // doesn't hide the other side's buttons. Once THIS viewer resolves, only
    // their own row disappears (replaced by the review prompt elsewhere).
    if (hasResolved) return null;

    const completeLabel = role === "employer" ? "Done Deal" : "Job's Done";
    const notCompletedLabel = role === "employer" ? "Not Done" : "Unsatisfied";

    return (
      <View style={styles.actions}>
        <View style={styles.actionsRow}>
          <Button
            label={completeLabel}
            variant="primary"
            size="sm"
            onPress={onComplete}
            style={styles.actionBtn}
          />
          <Button
            label={notCompletedLabel}
            variant="danger"
            size="sm"
            onPress={onNotCompleted}
            style={styles.actionBtn}
          />
        </View>
        <Button
          label="Cancel"
          variant="outline"
          size="sm"
          onPress={onCancel}
          fullWidth
        />
      </View>
    );
  }

  if (!canAccept) return null;
  return (
    <View style={styles.actions}>
      <Button
        label={acceptLabel}
        variant="primary"
        size="sm"
        onPress={onAccept}
        fullWidth
      />
    </View>
  );
}

const styles = StyleSheet.create({
  actions: { gap: spacing.sm, marginTop: spacing.sm },
  actionsRow: { flexDirection: "row", gap: spacing.sm },
  actionBtn: { flex: 1 },
});
