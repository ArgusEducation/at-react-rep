import type { Meta } from '@storybook/react';
import { Layout } from 'src/store/components/Layout/Layout';
import { Header } from 'src/store/components/Header/Header';
import React from 'react';

const meta: Meta<typeof Layout> = {
  title: 'Example/Layout',
  component: Layout,
};

export default meta;

export const Default = {
  args: {
    header: <Header />,
  },
};
