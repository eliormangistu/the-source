import { RefObject } from "react";
import { HeaderContent } from "@/features/content";

export interface DesktopNavProps {
  header: HeaderContent
  isUserMenuOpen: boolean;
  setIsUserMenuOpen: (value: boolean) => void;
  isAuthenticated: boolean;
  authLoading: boolean;
  user: {
    email?: string | null;
  } | null;
  onLogout: () => Promise<void>;
  userMenuRef: RefObject<HTMLDivElement | null>;
}

export interface MobileNavProps {
  header: HeaderContent
  isOpen: boolean;
  setIsOpen: (value: boolean) => void;
  isAuthenticated: boolean;
  authLoading: boolean;
  onLogout: () => Promise<void>;
  menuRef: RefObject<HTMLDivElement | null>;
}
