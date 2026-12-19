"use client";

import ErrorState from "@/components/feedback/ErrorState";

import { useContent } from "@/features/content";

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
