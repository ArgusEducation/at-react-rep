import React from 'react';
import { ThemeProvider } from '../../../app/themes/ThemeProvider';
import { ThemeToggler } from '../../../app/themes/ThemeToggler';

export default {
  title: 'ThemeChange/ThemeToggler',
  component: ThemeToggler,
};

export const Default = () => {
  return (
    <ThemeProvider>
      <ThemeToggler />
    </ThemeProvider>
  );
};
