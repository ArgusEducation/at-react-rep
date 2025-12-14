import type { Preview, StoryFn } from "@storybook/react";
import { I18nextProvider } from 'react-i18next';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { resources } from '../src/localization/resources';
import React from 'react';

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'ru',
    fallbackLng: 'ru',
    interpolation: {
      escapeValue: false,
    },
  });

const preview: Preview = {
  parameters: {
    actions: { argTypesRegex: "^on[A-Z].*" },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
  },
  decorators: [
    (Story: StoryFn) => {
      return (
        <I18nextProvider i18n={i18n}>
          <Story />
          </I18nextProvider>
      );
    },
  ],
};

export default preview;
