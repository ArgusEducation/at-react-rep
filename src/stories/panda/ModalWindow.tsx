import React from 'react';
import s from './modalWindow.module.sass';
import { Header } from './Header';
import { Button } from '../Button';

interface ModalWindowProps {
  visible?: boolean;
  children?: React.ReactNode;
  text?: string;
  onClose?: () => void;
}

export function ModalWindow(props: ModalWindowProps) {
  const { visible = true, children, text, onClose } = props;

  if (!visible) {
    return null;
  }

  return (
    <div className={s.window}>
      <Header logo="Window" />
      <div className={s.children}>{children}</div>
      <div className={s.text}>{text}</div>
      <div className={s.footer}>
        <Button primary size="small" onClick={onClose} label="Закрыть" />
      </div>
    </div>
  );
}
