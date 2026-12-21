"use client";

import { useEffect } from "react";

import { handleEscape } from "@/lib/accessibility";

import { ModalProps } from "@/components/ui/modal-types";
import Button from "./Button";
import Card from "./Card";


import styles from "./Modal.module.scss";

export default function Modal({
  isOpen,
  title,
  message,
  children,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  onConfirm,
  onCancel,
}: ModalProps) {
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      handleEscape(event, onCancel);
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onCancel]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className={styles["modal-overlay"]}
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onCancel();
        }
      }}
    >
      <Card
        as="section"
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <h2 id="modal-title">{title}</h2>

        {message && <p>{message}</p>}

        {children}

        <div className={styles["modal-actions"]}>
          <Button
            type="button"
            className={styles["modal-cancel-button"]}
            onClick={onCancel}
          >
            {cancelLabel}
          </Button>

          {onConfirm && (
            <Button
              type="button"
              className={styles["modal-confirm-button"]}
              onClick={onConfirm}
            >
              {confirmLabel}
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
}
