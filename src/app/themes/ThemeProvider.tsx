import React, { createContext, FC, useContext, useState, useCallback, useMemo } from 'react';

export const enum Theme {
  dark = 'dark',
  light = 'light',
}

export type ThemeProviderProps = {
  children?: React.ReactNode;
};

export type ThemeContext = {
  theme: Theme;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContext>({} as ThemeContext);

export const useThemeContext = (): ThemeContext => useContext(ThemeContext);

export const ThemeProvider: FC<ThemeProviderProps> = (props) => {
  const { children } = props;
  const [theme, setTheme] = useState(Theme.light);

  const toggleTheme = useCallback(() => setTheme((v) => (v == Theme.light ? Theme.dark : Theme.light)), []);
  const context: ThemeContext = useMemo(() => ({ theme, toggleTheme, setTheme }), [theme, toggleTheme, setTheme]);

  return (
    <ThemeContext.Provider value={context}>
      <div>{children}</div>
    </ThemeContext.Provider>
  );
};
