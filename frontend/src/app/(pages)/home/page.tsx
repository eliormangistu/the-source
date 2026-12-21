"use client";


import { useContent } from "@/features/content";

import styles from "./home.module.scss";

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
    <main className={styles["home-page"]}>
      <h1>THE SOURCE</h1>
    </main>
  );
}
