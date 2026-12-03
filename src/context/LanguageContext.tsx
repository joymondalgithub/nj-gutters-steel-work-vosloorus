"use client";

import { createContext, useContext, type ReactNode } from "react";
import { MotionConfig } from "framer-motion";

export type Language = "en";

interface LanguageContextValue {
  language: Language;
}

const LanguageContext = createContext<LanguageContextValue>({
  language: "en",
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageContext.Provider value={{ language: "en" }}>
        {children}
      </LanguageContext.Provider>
    </MotionConfig>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
