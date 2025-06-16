import React from 'react';
import { BasketButton } from './BasketButton';
import s from './basketButton.module.sass';

interface FullProductCardProps {
  price: number;
  src: string;
  category: string;
  name: string;
  description: string;
  count: number;
}

export const FullProductCard = (props: FullProductCardProps) => {
  const { price, src, category, name, description, count } = props;

  const isValidSource = typeof src === 'string' && src.trim() !== '';

  return (
    <div className={s.short}>
      <div>Стоимость: {price}</div>
      <div>Изображение: {isValidSource ? <img src={src}></img> : 'Нет'}</div>
      <div>Название категории: {category}</div>
      <div>Название: {name}</div>
      <div>Описание: {description}</div>
      <BasketButton count={count} />
    </div>
  );
};
