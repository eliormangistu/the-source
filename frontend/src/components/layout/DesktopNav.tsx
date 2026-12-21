"use client";

import Link from "next/link";

import { routes } from "@/lib/routes";

import { DesktopNavProps } from "@/components/layout/nav-types";
import { Button } from "@/components/ui";

import headerStyles from "./Header.module.scss";

export default function DesktopNav({
  header,
  isUserMenuOpen,
  setIsUserMenuOpen,
  isAuthenticated,
  authLoading,
  user,
  onLogout,
  userMenuRef,
}: DesktopNavProps) {
  return (
    <nav className={`${headerStyles["main-nav"]} ${headerStyles["desktop-nav"]}`} aria-label="Main navigation">
      <Link href={routes.home}>{header.home}</Link>

      <Link href={routes.discover}>{header.discover}</Link>

      <Link href={routes.create}>{header.create}</Link>

      <Link href={routes.journal}>{header.journal}</Link>

      <Link href={routes.shop}>{header.shop}</Link>

      <div className={headerStyles["user-menu"]} ref={userMenuRef}>
        <Button
          type="button"
          className={headerStyles["user-icon-button"]}
          onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
          aria-label={header.account}
          aria-expanded={isUserMenuOpen}
        >
          ☰
        </Button>

        {isUserMenuOpen && (
          <div className={headerStyles["user-dropdown"]}>
            {!authLoading && isAuthenticated ? (
              <>
                <div className={headerStyles["user-email"]}>{user?.email}</div>

                <Link
                  href={routes.account}
                  className={headerStyles["account-link"]}
                  onClick={() => setIsUserMenuOpen(false)}
                >
                  {header.account}
                </Link>

                <Button
                  type="button"
                  className={headerStyles["logout-button"]}
                  onClick={onLogout}
                >
                  {header.logout}
                </Button>
              </>
            ) : (
              <Link
                href={routes.login}
                className={headerStyles["user-login"]}
                onClick={() => setIsUserMenuOpen(false)}
              >
                {header.login}
              </Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
