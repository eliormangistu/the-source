"use client";

import { createContext, useContext, useEffect, useState } from "react";

import { getCurrentUser } from "@/features/user";
import { User } from "@/features/user";
import { logout as logoutApi } from "./api";
import { AuthContextValue, AuthProviderProps } from "./types";
import { googleLogout } from "@react-oauth/google";

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      try {
        const response = await getCurrentUser();
        setUser(response.data.user);
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    loadUser();
  }, []);

  const refreshUser = async () => {
    try {
      const response = await getCurrentUser();
      setUser(response.data.user);
    } catch {
      setUser(null);
    }
  };

  const logout = async () => {
    try {
      await logoutApi();
    } finally {
      googleLogout();

      localStorage.clear();
      sessionStorage.clear();

      setUser(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: user !== null,
        loading,
        logout,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
}
