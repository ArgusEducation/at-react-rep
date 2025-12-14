import { FullProductCardProps } from 'src/store/components/FullProductCard/FullProductCard';

let lastId = 0;

export const createRandomFullProductCard = (): FullProductCardProps => {
  lastId += 1;
  return {
    name: `Товар #${lastId}`,
    description: `Это прекрасный товар с уникальным номером ${lastId}. Он обладает невероятными свойствами и качеством.`,
    price: Math.floor(Math.random() * 5000) + 100,
    src: '',
    category: 'Случайная категория',
    count: 0,
  };
};
