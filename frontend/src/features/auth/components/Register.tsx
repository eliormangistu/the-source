"use client";

import { FormEvent, useState } from "react";

import { useRouter } from "next/navigation";

import Link from "next/link";

import { routes } from "@/lib/routes";

import { register } from "../api";

import GoogleLoginButton from "./GoogleLoginButton";

import { useAuth } from "../AuthContext";

import { useContent } from "@/features/content";
import { Button, Card, Input } from "@/components/ui";

import PasswordRequirements from "./PasswordRequirements";
import { MAX_PASSWORD_LENGTH, MIN_PASSWORD_LENGTH } from "../password-constants";
import { isPasswordValid } from "../password-validation";

import styles from "./Register.module.scss";

export default function Register() {
  const router = useRouter();

  const { refreshUser } = useAuth();

  const { content, language, loading: contentLoading } = useContent();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (contentLoading || !content) {
    return null;
  }

  const registerContent = content[language].registerpage;
  const passwordValid = isPasswordValid(password);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!passwordValid) {
      setError("Password does not meet all requirements.");
      return;
    }

    setError("");
    setLoading(true);
    try {
      await register({
        name,
        email,
        password,
      });

      await refreshUser();

      router.push(routes.account);
    } catch (error) {
      console.error("Registration failed:", error);

      setError(registerContent.registrationError);
    } finally {
      setLoading(false);
    }
  }

  function handleGoogleLoginSuccess() {
    router.push(routes.account);
  }

  return (
    <main className={styles["register-page"]}>
      <Card as="section" className={styles["register-card"]} variant="retro">
        <h1>{registerContent.title}</h1>

        <form onSubmit={handleSubmit} className={styles["register-form"]}>
          <label htmlFor="name">{registerContent.nameLabel}</label>

          <Input
            className={styles["register-field"]}
            id="name"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
            autoComplete="name"
          />

          <label htmlFor="email">{registerContent.emailLabel}</label>

          <Input
            className={styles["register-field"]}
            id="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
            autoComplete="email"
          />

          <label htmlFor="password">{registerContent.passwordLabel}</label>

          <Input
            className={styles["register-field"]}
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

          {error && <p className={styles["register-error"]}>{error}</p>}

          <Button
            type="submit"
            variant="primary"
            disabled={loading || !passwordValid}
          >
            {loading
              ? registerContent.loadingText
              : registerContent.registerButton}
          </Button>
        </form>

        <div className={styles["register-divider"]}>
          <span>{registerContent.dividerText}</span>
        </div>

        <div className={styles["google-register"]}>
          <GoogleLoginButton onLoginSuccess={handleGoogleLoginSuccess} />
        </div>

        <p className={styles["login-prompt"]}>{registerContent.loginPrompt}</p>

        <Link href="/login" className={styles["login-link"]}>
          {registerContent.loginLink}
        </Link>
      </Card>
    </main>
  );
}
