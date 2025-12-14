import type { Meta } from '@storybook/react';

import { FullProductCard } from 'src/store/components/FullProductCard/FullProductCard';

const meta: Meta<typeof FullProductCard> = {
  title: 'FullProductCard',
  component: FullProductCard,
};

export default meta;

export const Default = {
  args: {
    price: 12000000,
    src: '',
    category: 'Продукт',
    name: 'Тестовый продукт',
    description: 'Очень-очень-очень длинное описание продукта для тестировани отображения описания',
    count: 0,
  },
};
