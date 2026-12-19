"use client";

import { useState } from "react";

import AccountDetails from "@/components/account/AccountDetails";
import { useAuth } from "@/context/AuthContext";
import { useContent } from "@/hooks/content";

import { routes } from "@/routes/routes";

import { deleteAccount } from "@/api/auth";
import { Button, Card, Image, Modal } from "@/components/ui";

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
    <main className="account-page">
      <Card as="section" className="account-header" variant="retro">
        <div>
          {/* <p className="account-eyebrow">{account.accountEyebrow}</p> */}

          <h1>
            {account.welcomeText}
            {user?.name ? `, ${user.name}` : ""}
          </h1>

          <p className="account-subtitle">{account.subtitle}</p>
        </div>
      </Card>

      <section className="account-info">
        <Card as="article" className="account-card">
          <div className="account-account-avatar">
            {user?.avatar_url ? (
              <Image
                src={user.avatar_url}
                alt="account picture"
                width={88}
                height={88}
                className="ui-image--avatar"
              />
            ) : (
              <span>{user?.name?.charAt(0).toUpperCase() || "?"}</span>
            )}
          </div>

          <p className="account-eyebrow">{account.accountEyebrow}</p>

          <h2>{account.yourDetailsTitle}</h2>

          <div className="account-details">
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
            className="account-cv-button"
            onClick={() => setIsaccountDetailsOpen(true)}
          >
            {account.editProfileButton}
          </Button>
        </Card>
      </section>

      <section className="account-danger-zone">
        <div>
          <p className="account-eyebrow">{account.dangerZoneEyebrow}</p>

          <h2>{account.deleteAccountTitle}</h2>

          <p>{account.deleteAccountMessage}</p>
        </div>

        <Button
          type="button"
          className="account-delete-button"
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