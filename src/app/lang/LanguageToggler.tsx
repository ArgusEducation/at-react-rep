import React from 'react';
import { useTranslation } from 'react-i18next';
import { useLanguageContext } from './LanguageProvide';

export const LanguageToggler = () => {
  const { t } = useTranslation();
  const { language, toggleLanguage } = useLanguageContext();

  return (
    <div>
      <h1>{t('welcome')}</h1>
      <p>Current language: {language}</p>
      <button onClick={toggleLanguage}>Toggle Language</button>
    </div>
  );
};
