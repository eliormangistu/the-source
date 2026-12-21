"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import { login } from "../api";
import GoogleLoginButton from "./GoogleLoginButton";
import { useAuth } from "../AuthContext";
import { routes } from "@/lib/routes";
import { useContent } from "@/features/content";
import { ApiError } from "@/lib/api/error";
import { ErrorMessage } from "@/lib/messages";
import { Button, Card, Input } from "@/components/ui";

import styles from "./Login.module.scss";

export default function Login() {
  const router = useRouter();
  const { refreshUser } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { content, language, loading: contentLoading } = useContent();

  if (contentLoading || !content) {
    return null;
  }

  const loginContent = content[language].loginpage;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      await login({
        email,
        password,
      });

      await refreshUser();

      router.push(routes.home);
    } catch (error) {
      console.error("Login failed:", error);
      if (error instanceof ApiError && error.statusCode === 429) {
        setError(error.message);
      } else if (error instanceof ApiError && error.statusCode === 401) {
        setError(loginContent.invalidCredentials);
      } else {
        setError(
          error instanceof ApiError
            ? error.message
            : ErrorMessage.REQUEST_FAILED,
        );
      }
    } finally {
      setLoading(false);
    }
  }

  function handleGoogleLoginSuccess() {
    router.push(routes.account);
  }

  return (
    <main className={styles["login-page"]}>
      <Card as="section" className={styles["login-card"]} variant="retro">
        <h1>{loginContent.title}</h1>

        <form onSubmit={handleSubmit} className={styles["login-form"]}>
          <label htmlFor="email">{loginContent.emailLabel}</label>

          <Input
            className={styles["login-field"]}
            id="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
            autoComplete="email"
          />

          <label htmlFor="password">{loginContent.passwordLabel}</label>

          <Input
            className={styles["login-field"]}
            id="password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
            autoComplete="current-password"
          />

          {error && <p className={styles["login-error"]}>{error}</p>}

          <div className="forgot-password">
            <Link href={routes.forgotPassword}>Forgot password?</Link>
          </div>

          <Button type="submit" variant="primary" disabled={loading}>
            {loading ? loginContent.loadingText : loginContent.loginButton}
          </Button>
        </form>

        <div className={styles["login-divider"]}>
          <span>{loginContent.dividerText}</span>
        </div>

        <div className={styles["google-login"]}>
          <GoogleLoginButton onLoginSuccess={handleGoogleLoginSuccess} />
        </div>

        <p className={styles["register-prompt"]}>{loginContent.registerPrompt}</p>

        <Link href="/register" className={styles["register-link"]}>
          {loginContent.registerLink}
        </Link>
      </Card>
    </main>
  );
}
