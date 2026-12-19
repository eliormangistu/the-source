"use client";

import Image from "next/image";
import Link from "next/link";

import userIcon from "@/assets/images/red-yellow-flower.png";
import { routes } from "@/routes/routes";

import { DesktopNavProps } from "@/types/navbar";
import { Button } from "@/components/ui";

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
    <nav className="main-nav desktop-nav" aria-label="Main navigation">
      <Link href={routes.home}>{header.home}</Link>

      <Link href={routes.discover}>{header.discover}</Link>

      <Link href={routes.create}>{header.create}</Link>

      <Link href={routes.journal}>{header.journal}</Link>

      <Link href={routes.shop}>{header.shop}</Link>

      <div className="user-menu" ref={userMenuRef}>
        <Button
          type="button"
          className="user-icon-button"
          onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
          aria-label={header.account}
          aria-expanded={isUserMenuOpen}
        >
          ☰
        </Button>

        {isUserMenuOpen && (
          <div className="user-dropdown">
            {!authLoading && isAuthenticated ? (
              <>
                <div className="user-email">{user?.email}</div>

                <Link
                  href={routes.account}
                  className="account-link"
                  onClick={() => setIsUserMenuOpen(false)}
                >
                  {header.account}
                </Link>

                <Button
                  type="button"
                  className="logout-button"
                  onClick={onLogout}
                >
                  {header.logout}
                </Button>
              </>
            ) : (
              <Link
                href={routes.login}
                className="user-login"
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
