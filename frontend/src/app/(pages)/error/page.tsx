"use client";

import ErrorState from "@/components/error/ErrorState";

import { useContent } from "@/hooks/content";

export default function ErrorPage() {
  const { content, language, loading } = useContent();

  if (loading || !content) {
    return null;
  }

  const error = content[language].errorpage;

  return (
    <ErrorState
      title={error.title}
      message={error.message}
    // retryLabel={error.retryLabel}
    />
  );
}
