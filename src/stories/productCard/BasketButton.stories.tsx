import type { Meta } from '@storybook/react';

import { BasketButton } from 'src/store/components/BasketButton/BasketButton';

const meta: Meta<typeof BasketButton> = {
  title: 'BasketButton',
  component: BasketButton,
};

export default meta;
export const Empty = {
  args: {
    count: 0,
  },
};

export const NotEmpty = {
  args: {
    count: 10,
  },
};
