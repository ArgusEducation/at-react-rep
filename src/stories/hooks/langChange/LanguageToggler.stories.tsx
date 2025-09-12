import React from 'react';
import { LanguageProvider } from '../../../app/lang/LanguageProvide';
import { LanguageToggler } from '../../../app/lang/LanguageToggler';

export default {
  title: 'LanguageChange/LanguageToggler',
  component: LanguageToggler,
};

export const Default = () => {
  return (
    <LanguageProvider>
      <LanguageToggler />
    </LanguageProvider>
  );
};
