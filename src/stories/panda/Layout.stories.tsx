import type { Meta } from '@storybook/react';
import { Layout } from './Layout';
import { Header } from './Header';
import React from 'react';

const meta: Meta<typeof Layout> = {
  title: 'Example/Layout',
  component: Layout,
};

export default meta;

export const Default = {
  args: {
    header: <Header logo="Panda" />,
  },
};
