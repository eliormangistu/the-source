"use client";

import { ChangeEvent, useEffect, useRef, useState } from "react";

import { useAuth } from "@/features/auth";

import { updateUseraccount, deleteUserAvatar } from "@/features/user";

import { handleDialogKeyDown } from "@/lib/accessibility";

import { Trash2 } from "lucide-react";
import { Button, Card, Image, Input } from "@/components/ui";


import accountStyles from "./Account.module.scss";

import styles from "./AccountDetails.module.scss";

interface accountDetailsProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AccountDetails({
  isOpen,
  onClose,
}: accountDetailsProps) {
  const { user, refreshUser } = useAuth();

  const dialogRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const avatarInputRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState("");
  const [selectedAvatar, setSelectedAvatar] = useState<File | null>(null);
  const [removeAvatar, setRemoveAvatar] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Initialize form when the dialog opens
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    setName(user?.name ?? "");
    setSelectedAvatar(null);
    setRemoveAvatar(false);
    setError("");

    if (avatarInputRef.current) {
      avatarInputRef.current.value = "";
    }
  }, [isOpen, user]);

  // Create and clean up avatar preview
  useEffect(() => {
    if (!selectedAvatar) {
      setPreviewUrl(null);
      return;
    }

    const objectUrl = URL.createObjectURL(selectedAvatar);

    setPreviewUrl(objectUrl);

    return () => {
      URL.revokeObjectURL(objectUrl);
    };
  }, [selectedAvatar]);

  // Manage keyboard navigation and focus
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousActiveElement = document.activeElement as HTMLElement | null;

    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      const dialog = dialogRef.current;

      if (!dialog) {
        return;
      }

      handleDialogKeyDown(event, dialog, onClose);
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      previousActiveElement?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  function handleAvatarChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    setSelectedAvatar(file);
    setRemoveAvatar(false);
    setError("");
  }

  function handleAvatarRemoval() {
    setSelectedAvatar(null);
    setRemoveAvatar(true);

    if (avatarInputRef.current) {
      avatarInputRef.current.value = "";
    }
  }

  async function handleSave() {
    const updatedName = name.trim();
    const nameChanged = updatedName !== user?.name;
    const avatarChanged = selectedAvatar !== null;

    if (!updatedName) {
      setError("Name cannot be empty.");
      return;
    }

    if (!nameChanged && !avatarChanged && !removeAvatar) {
      onClose();
      return;
    }

    setSaving(true);
    setError("");

    try {
      if (nameChanged || avatarChanged) {
        const formData = new FormData();

        if (nameChanged) {
          formData.append("name", updatedName);
        }

        if (selectedAvatar) {
          formData.append("avatar", selectedAvatar);
        }

        await updateUseraccount(formData);
      }

      if (removeAvatar) {
        await deleteUserAvatar();
      }

      await refreshUser();
      onClose();
    } catch {
      setError("Could not update your account. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  const currentAvatar = removeAvatar
    ? null
    : previewUrl || user?.avatar_url || null;

  return (
    <div
      className={styles["account-details-overlay"]}
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !saving) {
          onClose();
        }
      }}
    >
      <Card
        as="article"
        ref={dialogRef}
        className={styles["account-details-dialog"]}
        role="dialog"
        aria-modal="true"
        aria-labelledby="account-details-title"
        tabIndex={-1}
      >
        <Button
          ref={closeButtonRef}
          type="button"
          className={styles["account-details-close"]}
          onClick={onClose}
          disabled={saving}
          aria-label="Close account editor"
        >
          <span aria-hidden="true">×</span>
        </Button>

        <h2 id="account-details-title">Edit account</h2>

        <div className={styles["account-details-form"]}>
          <div className={styles["account-details-avatar"]}>
            <div className={styles["account-avatar-wrapper"]}>
              <Button
                type="button"
                className={styles["account-avatar"]}
                onClick={() => avatarInputRef.current?.click()}
                disabled={saving}
                aria-label="Choose account picture"
              >
                {currentAvatar ? (
                  <Image
                    src={currentAvatar}
                    alt=""
                    width={128}
                    height={128}
                    className={accountStyles["ui-image--avatar"]}
                  />
                ) : (
                  <span className={styles["account-avatar-placeholder"]}>
                    {name.charAt(0).toUpperCase() || "?"}
                  </span>
                )}
              </Button>

              {(user?.avatar_url || selectedAvatar) && !removeAvatar && (
                <Button
                  type="button"
                  className={styles["account-avatar-remove-button"]}
                  onClick={handleAvatarRemoval}
                  disabled={saving}
                  aria-label="Remove account picture"
                >
                  <Trash2 size={16} strokeWidth={2} />
                </Button>
              )}
            </div>

            <input
              ref={avatarInputRef}
              type="file"
              accept="image/*"
              className={styles["account-avatar-input"]}
              onChange={handleAvatarChange}
            />

            <p>Click the image to upload a new picture</p>
          </div>

          <label className={styles["account-details-label"]} htmlFor="account-name">
            Name
            <Input
              id="account-name"
              type="text"
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                setError("");
              }}
              maxLength={100}
              disabled={saving}
              required
            />
          </label>

          {error && (
            <p className={styles["account-details-error"]} role="alert">
              {error}
            </p>
          )}
        </div>

        <div className={styles["account-details-actions"]}>
          <Button
            type="button"
            className={styles["account-details-cancel"]}
            onClick={onClose}
            disabled={saving}
          >
            Cancel
          </Button>

          <Button
            type="button"
            className={styles["account-details-save"]}
            onClick={handleSave}
            disabled={saving}
          >
            {saving ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      </Card>
    </div>
  );
}
