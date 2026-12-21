"use client";

import { useState } from "react";

import AccountDetails from "./AccountDetails";
import { useAuth } from "@/features/auth";
import { useContent } from "@/features/content";

import { routes } from "@/lib/routes";

import { deleteAccount } from "@/features/auth";
import { Button, Card, Image, Modal } from "@/components/ui";

import styles from "./Account.module.scss";

export default function Account() {
  const { user, logout } = useAuth();
  const { content, language, loading } = useContent();

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isaccountDetailsOpen, setIsaccountDetailsOpen] = useState(false);

  async function handleDeleteAccount() {
    await deleteAccount();
    await logout();
    window.location.href = routes.login;
  }

  if (loading || !content) {
    return null;
  }

  const account = content[language].accountpage;

  return (
    <main className={styles["account-page"]}>
      <Card as="section" className={styles["account-header"]} variant="retro">
        <div>
          {/* <p className={styles["account-eyebrow"]}>{account.accountEyebrow}</p> */}

          <h1>
            {account.welcomeText}
            {user?.name ? `, ${user.name}` : ""}
          </h1>

          <p className={styles["account-subtitle"]}>{account.subtitle}</p>
        </div>
      </Card>

      <section className={styles["account-info"]}>
        <Card as="article" className={styles["account-card"]}>
          <div className={styles["account-account-avatar"]}>
            {user?.avatar_url ? (
              <Image
                src={user.avatar_url}
                alt="account picture"
                width={88}
                height={88}
                className={styles["ui-image--avatar"]}
              />
            ) : (
              <span>{user?.name?.charAt(0).toUpperCase() || "?"}</span>
            )}
          </div>

          <p className={styles["account-eyebrow"]}>{account.accountEyebrow}</p>

          <h2>{account.yourDetailsTitle}</h2>

          <div className={styles["account-details"]}>
            <div>
              <span>{account.nameLabel}</span>
              <strong>{user?.name || "—"}</strong>
            </div>

            <div>
              <span>{account.emailLabel}</span>
              <strong>{user?.email || "—"}</strong>
            </div>
          </div>

          <Button
            type="button"
            className={styles["account-cv-button"]}
            onClick={() => setIsaccountDetailsOpen(true)}
          >
            {account.editProfileButton}
          </Button>
        </Card>
      </section>

      <section className={styles["account-danger-zone"]}>
        <div>
          <p className={styles["account-eyebrow"]}>{account.dangerZoneEyebrow}</p>

          <h2>{account.deleteAccountTitle}</h2>

          <p>{account.deleteAccountMessage}</p>
        </div>

        <Button
          type="button"
          className={styles["account-delete-button"]}
          onClick={() => setIsDeleteModalOpen(true)}
        >
          {account.deleteAccountButton}
        </Button>
      </section>

      <Modal
        isOpen={isDeleteModalOpen}
        title={account.deleteModalTitle}
        message={account.deleteModalMessage}
        confirmLabel={account.deleteModalConfirm}
        cancelLabel={account.deleteModalCancel}
        onCancel={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDeleteAccount}
      />

      <AccountDetails
        isOpen={isaccountDetailsOpen}
        onClose={() => setIsaccountDetailsOpen(false)}
      />
    </main>
  );
}