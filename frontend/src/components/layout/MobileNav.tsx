"use client";

import Link from "next/link";

import { routes } from "@/lib/routes";

import { MobileNavProps } from "@/components/layout/nav-types";
import { Button } from "@/components/ui";

import headerStyles from "./Header.module.scss";

export default function MobileNav({
  header,
  isOpen,
  setIsOpen,
  isAuthenticated,
  authLoading,
  onLogout,
  menuRef,
}: MobileNavProps) {
  return (
    <>
      <div ref={menuRef}>
        <Button
          type="button"
          className={headerStyles["mobile-menu-button"]}
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
        >
          ☰
        </Button>

        {isOpen && (
          <nav className={headerStyles["mobile-nav"]} aria-label="Mobile navigation">
            <Link
              href={routes.home}
              className={headerStyles["mobile-nav-button"]}
              onClick={() => setIsOpen(false)}
            >
              {header.home}
            </Link>

            <Link
              href={routes.discover}
              className={headerStyles["mobile-nav-button"]}
              onClick={() => setIsOpen(false)}
            >
              {header.discover}
            </Link>

            <Link
              href={routes.create}
              className={headerStyles["mobile-nav-button"]}
              onClick={() => setIsOpen(false)}
            >
              {header.create}
            </Link>

            <Link
              href={routes.journal}
              className={headerStyles["mobile-nav-button"]}
              onClick={() => setIsOpen(false)}
            >
              {header.journal}
            </Link>

            <Link
              href={routes.shop}
              className={headerStyles["mobile-nav-button"]}
              onClick={() => setIsOpen(false)}
            >
              {header.shop}
            </Link>

            {!authLoading && isAuthenticated ? (
              <>
                <Link
                  href={routes.account}
                  className={headerStyles["mobile-nav-link"]}
                  onClick={() => setIsOpen(false)}
                >
                  {header.account}
                </Link>

                <Button
                  type="button"
                  className={headerStyles["mobile-nav-link"]}
                  onClick={onLogout}
                >
                  {header.logout}
                </Button>
              </>
            ) : (
              <Link
                href={routes.login}
                className={headerStyles["mobile-nav-link"]}
                onClick={() => setIsOpen(false)}
              >
                {header.login}
              </Link>
            )}
          </nav>
        )}
      </div>
    </>
  );
}
