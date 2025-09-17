import React from 'react';
import s from './modalWindow.module.sass';
import { Header } from './Header';
import { Button } from '../Button';
import ReactDOM from 'react-dom';

interface ModalWindowProps {
  visible?: boolean;
  children?: React.ReactNode;
  onClose?: () => void;
}

export function ModalWindow(props: ModalWindowProps) {
  const { visible = true, children, onClose } = props;

  if (!visible) {
    return null;
  }

  return ReactDOM.createPortal(
    <div className={s.window}>
      <Header logo="Window" />
      <div className={s.children}>{children}</div>
      <div className={s.footer}>
        <Button primary size="small" onClick={onClose} label="Закрыть" />
      </div>
    </div>,
    document.body
  );
}
