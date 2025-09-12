import type { Meta } from '@storybook/react';

import { ShortProductCard } from './ShortProductCard';

const meta: Meta<typeof ShortProductCard> = {
  title: 'ProductCard/ShortProductCard',
  component: ShortProductCard,
};

export default meta;

export const Default = {
  args: {
    price: 12000000,
    src: '',
    name: 'Тестовый продукт',
    description: 'Очень-очень-очень длинное описание продукта для тестировани отображения описания',
    count: 0,
  },
};
