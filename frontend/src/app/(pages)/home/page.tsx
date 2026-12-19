"use client";

import "@/styles/pages/_home.scss";

import { useContent } from "@/features/content";

export default function HomePage() {
  // const { content, language, loading } = useContent();

  // if (loading) {
  //   return null;
  // }

  // if (error || !content) {
  //   return null;
  // }

  // const home = content[language].homepage;

  return (
    <main className="home-page">
      <h1>THE SOURCE</h1>
    </main>
  );
}
