import React from 'react';
import { BasketButton } from 'src/store/components/BasketButton/BasketButton';
import s from 'src/store/components/BasketButton/basketButton.module.sass';

interface ShortProductCardProps {
  price: number;
  src: string;
  name: string;
  description: string;
  count: number;
}

export const ShortProductCard = (props: ShortProductCardProps) => {
  const { price, src, name, description, count } = props;

  const isValidSource = typeof src === 'string' && src.trim() !== '';
  let slicedDesc;
  if (description && description.trim() !== '') {
    const ellipsis = '...';
    slicedDesc = description.slice(0, 50);
    if (slicedDesc != description) {
      slicedDesc = slicedDesc + ellipsis;
    }
  }

  return (
    <div className={s.short}>
      <div>Стоимость: {price}</div>
      <div>Изображение: {isValidSource ? <img src={src}></img> : 'Нет'}</div>
      <div>Название: {name}</div>
      <div>Описание: {slicedDesc}</div>
      <BasketButton count={count} />
    </div>
  );
};
