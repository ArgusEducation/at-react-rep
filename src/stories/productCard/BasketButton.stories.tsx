import type { Meta } from '@storybook/react';

import { BasketButton } from './BasketButton';

const meta: Meta<typeof BasketButton> = {
  title: 'ProductCard/Button',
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
