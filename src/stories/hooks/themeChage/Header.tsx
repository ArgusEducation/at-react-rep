import React from 'react';
import s from './header.module.sass';
import { ThemeToggler } from '../../../app/themes/ThemeToggler';
import { ThemeProvider, useThemeContext } from '../../../app/themes/ThemeProvider';
import { LanguageProvider } from '../../../app/lang/LanguageProvide';
import { LanguageToggler } from '../../../app/lang/LanguageToggler';

interface HeaderProps {
  children?: React.ReactNode;
}

export function Header(props: HeaderProps) {
  const { theme } = useThemeContext();
  const { children } = props;
  return (
    <LanguageProvider>
      <ThemeProvider>
        <div className={`${s.header} ${s[theme]}`}>
          <ThemeToggler />
          <LanguageToggler />
          <div>{children}</div>
        </div>
      </ThemeProvider>
    </LanguageProvider>
  );
}
