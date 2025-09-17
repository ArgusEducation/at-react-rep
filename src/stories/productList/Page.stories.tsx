import type { Meta } from '@storybook/react';
import { Page } from './Page';

const meta: Meta<typeof Page> = {
  title: 'Portal/PageWithModalWindow',
  component: Page,
  tags: ['autodocs'],
};

export default meta;

export const Default = {
  args: {},
};
