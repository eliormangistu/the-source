"use client";

import {
  createContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import { getContent } from "@/api/content";
import {
  Content,
  ContentContextValue,
  Language,
} from "@/types/content";
import LanguageDirection from "@/app/providers/languages";

const CONTENT_STORAGE_KEY = "the-source-content";
const LANGUAGE_STORAGE_KEY = "the-source-language";

export const ContentContext = createContext<ContentContextValue>({
  content: null,
  language: "he",
  setLanguage: () => { },
  loading: true,
  error: false,
});

export function ContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<Content | null>(null);
  const [language, setLanguageState] = useState<Language>("he");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function loadContent() {
      try {
        const savedLanguage = localStorage.getItem(LANGUAGE_STORAGE_KEY);

        if (savedLanguage === "he" || savedLanguage === "en") {
          setLanguageState(savedLanguage);
        }

        const cachedContent = localStorage.getItem(CONTENT_STORAGE_KEY);

        if (cachedContent) {
          setContent(JSON.parse(cachedContent));
          return;
        }

        const response = await getContent();

        if (!response.success) {
          setError(true);
          return;
        }

        setContent(response.data);

        localStorage.setItem(
          CONTENT_STORAGE_KEY,
          JSON.stringify(response.data),
        );
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    loadContent();
  }, []);

  function setLanguage(language: Language) {
    setLanguageState(language);
    localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
  }

  return (
    <ContentContext.Provider
      value={{
        content,
        language,
        setLanguage,
        loading,
        error,
      }}
    >
      <LanguageDirection />
      {children}
    </ContentContext.Provider>
  );
}