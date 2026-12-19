"use client";

import Image from "next/image";

import { useContent } from "@/features/content";

import "@/styles/layout/_footer.scss";

export default function Footer() {
  const { content, language, loading } = useContent();

  if (loading || !content) {
    return null;
  }

  const footer = content[language].footer;

  return (
    <footer className="site-footer">
      <p>
        {footer.copyright}

      </p>
    </footer>
  );
}
