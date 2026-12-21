"use client";

import { FormEvent, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";

import { resetPassword } from "../api";
import { routes } from "@/lib/routes";
import { ErrorMessage } from "@/lib/messages";
import { ApiError } from "@/lib/api/error";
import { Button, Card, Input } from "@/components/ui";
import { MAX_PASSWORD_LENGTH, MIN_PASSWORD_LENGTH } from "../password-constants";
import { isPasswordValid } from "../password-validation";
import PasswordRequirements from "./PasswordRequirements";
import { useContent } from "@/features/content";

import registerStyles from "./Register.module.scss";

export default function ResetPassword() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const token = searchParams.get("token");

  const { content, loading: contentLoading } = useContent();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  if (contentLoading || !content) {
    return null;
  }

  const passwordValid = isPasswordValid(password);
  const passwordsMatch =
    password.length > 0 && password === confirmPassword;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!token) {
      setError(ErrorMessage.INVALID_OR_MISSING_RESET_LINK);
      return;
    }

    if (!passwordValid || !passwordsMatch) {
      return;
    }

    setLoading(true);

    try {
      const response = await resetPassword(token, password);

      setSuccessMessage(response.message);
      setSuccess(true);
    } catch (error) {
      console.error("Password reset failed:", error);

      setError(
        error instanceof ApiError
          ? error.message
          : ErrorMessage.PASSWORD_RESET_REQUEST_FAILED,
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className={registerStyles["register-page"]}>
      <Card as="section" className={registerStyles["register-card"]} variant="retro">
        <h1>Reset Password</h1>

        {success ? (
          <>
            <p className="reset-message">{successMessage}</p>

            <Button
              type="button"
              variant="primary"
              onClick={() => router.push(routes.login)}
            >
              Back to login
            </Button>
          </>
        ) : (
          <>
            <p className="reset-message">
              Enter your new password below.
            </p>

            <form onSubmit={handleSubmit} className={registerStyles["register-form"]}>
              <label htmlFor="password">New password</label>

              <Input
                className={registerStyles["register-field"]}
                id="password"
                type="password"
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  setError("");
                }}
                required
                minLength={MIN_PASSWORD_LENGTH}
                maxLength={MAX_PASSWORD_LENGTH}
                autoComplete="new-password"
              />

              <PasswordRequirements password={password} />

              <label htmlFor="confirmPassword">
                Confirm new password
              </label>

              <Input
                className={registerStyles["register-field"]}
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(event) => {
                  setConfirmPassword(event.target.value);
                  setError("");
                }}
                required
                minLength={MIN_PASSWORD_LENGTH}
                maxLength={MAX_PASSWORD_LENGTH}
                autoComplete="new-password"
              />

              {confirmPassword.length > 0 && (
                <p
                  className={
                    passwordsMatch
                      ? registerStyles["password-match"]
                      : registerStyles["password-error"]
                  }
                >
                  {passwordsMatch
                    ? "Passwords match"
                    : "Passwords do not match"}
                </p>
              )}

              {error && <p className={registerStyles["register-error"]}>{error}</p>}

              <Button
                type="submit"
                variant="primary"
                disabled={
                  loading ||
                  !token ||
                  !passwordValid ||
                  !passwordsMatch
                }
              >
                {loading ? "Updating..." : "Update password"}
              </Button>
            </form>

            <Link
              href={routes.forgotPassword}
              className={registerStyles["login-link"]}
            >
              Request a new reset link
            </Link>
          </>
        )}
      </Card>
    </main>
  );
}