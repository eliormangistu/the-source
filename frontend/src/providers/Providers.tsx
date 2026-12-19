"use client";

import { GoogleOAuthProvider } from "@react-oauth/google";

import { AuthProvider } from "@/features/auth";
import { ContentProvider } from "@/features/content";
import { CONFIG } from "@/config";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <GoogleOAuthProvider clientId={CONFIG.google.clientId}>
      <AuthProvider>
        <ContentProvider>{children}</ContentProvider>
      </AuthProvider>
    </GoogleOAuthProvider>
  );
}
