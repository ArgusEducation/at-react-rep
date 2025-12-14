import React from 'react';
import s from './basketButton.module.sass';
import { Button } from '../Button/Button';

interface ButtonProps {
  count: number;
  onAddToCart?: () => void;
  onIncrement?: () => void;
  onDecrement?: () => void;
}

export function BasketButton(props: ButtonProps) {
  const { count, onAddToCart, onIncrement, onDecrement } = props;
  if (count == 0) {
    return <Button primary size="small" onClick={onAddToCart} label="В корзину" />;
  }
  return (
    <>
      <Button size="small" onClick={onDecrement} label="-" />
      <input className={s.input} value={props.count}></input>
      <Button size="small" onClick={onIncrement} label="+" />
    </>
  );
}
