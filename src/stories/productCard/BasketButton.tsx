import React from 'react';
import s from './basketButton.module.sass';
import { Button } from '../Button';

interface ButtonProps {
  onClick?: () => void;
  count: number;
}

export function BasketButton(props: ButtonProps) {
  const { count, onClick } = props;
  if (count == 0) {
    return <Button primary size="small" onClick={onClick} label="В корзину" />;
  }
  return (
    <>
      <Button size="small" label="-" />
      <input className={s.input} value={props.count}></input>
      <Button size="small" label="+" />
    </>
  );
}
