import type { Meta } from '@storybook/react';
import { Page } from './Page';

const meta: Meta<typeof Page> = {
  title: 'Hooks/Page',
  component: Page,
  tags: ['autodocs'],
};

export default meta;

export const Default = {
  args: {
    visible: true,
  },
};
