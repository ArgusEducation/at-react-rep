import React, { useState } from 'react';
import { BasketButton } from '../BasketButton/BasketButton';
import s from '../BasketButton/basketButton.module.sass';

export interface FullProductCardProps {
  price: number;
  src: string;
  category: string;
  name: string;
  description: string;
  count: number;
}

export const FullProductCard = (props: FullProductCardProps) => {
  const { price, src, category, name, description, count: initialCount } = props;
  const [count, setCount] = useState(initialCount);

  const isValidSource = typeof src === 'string' && src.trim() !== '';

  const handleAddToCart = () => {
    setCount(1);
  };

  const handleIncrement = () => {
    setCount((prevCount) => prevCount + 1);
  };

  const handleDecrement = () => {
    setCount((prevCount) => (prevCount > 1 ? prevCount - 1 : 0));
  };

  return (
    <div className={s.short}>
      <div>Стоимость: {price}</div>
      <div>Изображение: {isValidSource ? <img src={src}></img> : 'Нет'}</div>
      <div>Название категории: {category}</div>
      <div>Название: {name}</div>
      <div>Описание: {description}</div>
      <BasketButton
        count={count}
        onAddToCart={handleAddToCart}
        onIncrement={handleIncrement}
        onDecrement={handleDecrement}
      />
    </div>
  );
};
