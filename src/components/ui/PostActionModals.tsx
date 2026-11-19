import React from "react";
import ConfirmModal from "./ConfirmModal";
import NegotiateModal from "./NegotiateModal";
import { usePostActions } from "../../hooks/usePostActions";

type PostActionModalsProps = ReturnType<typeof usePostActions>;

export default function PostActionModals({
  pendingApply,
  confirmApply,
  cancelApply,
  pendingNegotiate,
  sendNegotiation,
  cancelNegotiate,
}: PostActionModalsProps) {
  return (
    <>
      <ConfirmModal
        visible={!!pendingApply}
        message="Are you sure you want to apply?"
        confirmText="Apply"
        onConfirm={confirmApply}
        onCancel={cancelApply}
      />
      <NegotiateModal
        visible={!!pendingNegotiate}
        onSend={sendNegotiation}
        onCancel={cancelNegotiate}
      />
    </>
  );
}
