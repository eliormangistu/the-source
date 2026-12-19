"use client";

import Link from "next/link";

import { routes } from "@/lib/routes";

import { MobileNavProps } from "@/components/layout/nav-types";
import { Button } from "@/components/ui";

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
          className="mobile-menu-button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
        >
          ☰
        </Button>

        {isOpen && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            <Link
              href={routes.home}
              className="mobile-nav-button"
              onClick={() => setIsOpen(false)}
            >
              {header.home}
            </Link>

            <Link
              href={routes.discover}
              className="mobile-nav-button"
              onClick={() => setIsOpen(false)}
            >
              {header.discover}
            </Link>

            <Link
              href={routes.create}
              className="mobile-nav-button"
              onClick={() => setIsOpen(false)}
            >
              {header.create}
            </Link>

            <Link
              href={routes.journal}
              className="mobile-nav-button"
              onClick={() => setIsOpen(false)}
            >
              {header.journal}
            </Link>

            <Link
              href={routes.shop}
              className="mobile-nav-button"
              onClick={() => setIsOpen(false)}
            >
              {header.shop}
            </Link>

            {!authLoading && isAuthenticated ? (
              <>
                <Link
                  href={routes.account}
                  className="mobile-nav-link"
                  onClick={() => setIsOpen(false)}
                >
                  {header.account}
                </Link>

                <Button
                  type="button"
                  className="mobile-nav-link"
                  onClick={onLogout}
                >
                  {header.logout}
                </Button>
              </>
            ) : (
              <Link
                href={routes.login}
                className="mobile-nav-link"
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
