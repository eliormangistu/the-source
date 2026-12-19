"use client";

import { useEffect } from "react";
import { useContent } from "@/hooks/content";

export default function LanguageDirection() {
    const { language } = useContent();

    useEffect(() => {
        document.documentElement.lang = language;
        document.documentElement.dir =
            language === "he" ? "rtl" : "ltr";
    }, [language]);

    return null;
}