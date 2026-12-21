"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Moon, Sun } from "lucide-react";

import { routes } from "@/lib/routes";
import { useAuth } from "@/features/auth";
import { useContent } from "@/features/content";
import { handleEscape } from "@/lib/accessibility";
import { useRouter } from "next/navigation";

import DesktopNav from "@/components/layout/DesktopNav";
import MobileNav from "@/components/layout/MobileNav";
import { Button } from "@/components/ui";


import styles from "./Header.module.scss";

export default function Header() {
  const router = useRouter();
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  const { isAuthenticated, loading: authLoading, user, logout } = useAuth();
  const { content, language, loading } = useContent();
  const { language: contentLanguage, setLanguage } = useContent();

  function toggleLanguage() {
    setLanguage(contentLanguage === "he" ? "en" : "he");
  }

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("the-source-theme");

    const initialTheme =
      savedTheme === "light" || savedTheme === "dark"
        ? savedTheme
        : window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";

    document.documentElement.dataset.theme = initialTheme;
    setTheme(initialTheme);


    function handleDocumentClick(event: MouseEvent) {
      const target = event.target as Node;

      if (userMenuRef.current && !userMenuRef.current.contains(target)) {
        setIsUserMenuOpen(false);
      }

      if (mobileMenuRef.current && !mobileMenuRef.current.contains(target)) {
        setIsMobileMenuOpen(false);
      }
    }

    function handleDocumentKeyDown(event: KeyboardEvent) {
      handleEscape(event, () => {
        setIsUserMenuOpen(false);
        setIsMobileMenuOpen(false);
      });
    }

    document.addEventListener("mousedown", handleDocumentClick);
    document.addEventListener("keydown", handleDocumentKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleDocumentClick);
      document.removeEventListener("keydown", handleDocumentKeyDown);
    };
  }, []);

  if (loading || !content) {
    return null;
  }

  const header = content[language].header;

  async function handleLogout() {
    await logout();

    setIsUserMenuOpen(false);
    setIsMobileMenuOpen(false);

    router.push(routes.login);
  }

  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";

    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem("the-source-theme", nextTheme);

    setTheme(nextTheme);
  }

  return (
    <header className={styles["site-header"]}>
      <Link href={routes.home} className={styles.logo}>
        {header.logo}
      </Link>

      <DesktopNav
        header={header}
        isUserMenuOpen={isUserMenuOpen}
        setIsUserMenuOpen={setIsUserMenuOpen}
        isAuthenticated={isAuthenticated}
        authLoading={authLoading}
        user={user}
        onLogout={handleLogout}
        userMenuRef={userMenuRef}
      />

      <Button
        type="button"
        className={styles["theme-toggle"]}
        onClick={toggleTheme}
        aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      >
        {theme === "dark" ? (
          <Sun size={17} aria-hidden="true" />
        ) : (
          <Moon size={17} aria-hidden="true" />
        )}
      </Button>

      <Button onClick={toggleLanguage}>
        {language === "he" ? "EN" : "HE"}
      </Button>

      <MobileNav
        header={header}
        isOpen={isMobileMenuOpen}
        setIsOpen={setIsMobileMenuOpen}
        isAuthenticated={isAuthenticated}
        authLoading={authLoading}
        onLogout={handleLogout}
        menuRef={mobileMenuRef}
      />
    </header>
  );
}
