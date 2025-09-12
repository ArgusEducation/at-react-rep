import React, { FC } from 'react';
import s from './themeToggler.module.sass';
import { Theme, useThemeContext } from './ThemeProvider';

export type ThemeTogglerProps = {
  className?: string;
};

export const ThemeToggler: FC<ThemeTogglerProps> = () => {
  const { theme, toggleTheme } = useThemeContext();

  return (
    <div className={s[theme]}>
      <input
        className={s.input}
        type="checkbox"
        id="themeToggler"
        onChange={() => {
          toggleTheme();
        }}
      />
      <label htmlFor="themeToggler">{theme == Theme.light ? Theme.dark : Theme.light}</label>
    </div>
  );
};
