import React, { createContext, useContext, useState, useEffect } from 'react';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

i18n.use(initReactI18next).init({
  resources: {
    en: {
      translation: {
        welcome: 'Welcome',
      },
    },
    ru: {
      translation: {
        welcome: 'Добро пожаловать',
      },
    },
  },
  lng: Language.EN,
  fallbackLng: Language.EN,
});
export const enum Language {
  EN = 'en',
  RU = 'ru',
}

export type LanguageProviderProps = {
  children?: React.ReactNode;
};

export type LanguageContext = {
  language: Language;
  toggleLanguage: () => void;
};

// Предоставим начальное значение для контекста, чтобы избежать приведения типов.
const LanguageContext = createContext<LanguageContext | null>(null);

export const useLanguageContext = (): LanguageContext => useContext(LanguageContext);

export const LanguageProvider = (props: LanguageProviderProps) => {
  const { children } = props;

  const [language, setLanguage] = useState(Language.EN);
  useEffect(() => {
    i18n.changeLanguage(language);
  }, [language]);

  const toggleLanguage = () => setLanguage((prev) => (prev === Language.EN ? Language.RU : Language.EN));
  const context: LanguageContext = { language, toggleLanguage };

  return <LanguageContext.Provider value={context}>{children}</LanguageContext.Provider>;
};
