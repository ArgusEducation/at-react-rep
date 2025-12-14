import type { Meta, StoryObj } from '@storybook/react';
import { ProductForm } from './ProductForm';

const meta: Meta<typeof ProductForm> = {
  title: 'Forms/ProductForm',
  component: ProductForm,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof ProductForm>;

// Пример товара для редактирования
const sampleProduct = {
  price: 2999.99,
  src: 'https://example.com/product-image.jpg',
  category: 'Электроника',
  name: 'Смартфон Premium X',
  description: 'Флагманский смартфон с отличной камерой и длительным временем работы батареи',
  count: 50,
};

// Story для добавления товара
export const AddProduct: Story = {
  args: {
    mode: 'add',
    onSubmit: (data) => {
      console.log('Добавлен товар:', data);
      alert('Товар добавлен (см. консоль)');
    },
  },
};

// Story для редактирования товара
export const EditProduct: Story = {
  args: {
    mode: 'edit',
    initialData: sampleProduct,
    onSubmit: (data) => {
      console.log('Товар отредактирован:', data);
      alert('Товар сохранен (см. консоль)');
    },
  },
};
