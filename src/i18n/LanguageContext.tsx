import React, { createContext, useContext, useState, useCallback } from 'react';
import { translations, Language, Translations } from './translations.ts';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: keyof Translations, subKey?: string, subKey2?: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('pt');

  const t = useCallback((key: keyof Translations, subKey?: string, subKey2?: string): string => {
    const section = translations[language][key];
    if (subKey && subKey2) {
      return (section as Record<string, Record<string, string>>)[subKey]?.[subKey2] ?? '';
    }
    if (subKey) {
      return (section as Record<string, string>)[subKey] ?? '';
    }
    return (section as unknown as string) ?? '';
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
};
