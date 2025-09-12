import React, { useState } from 'react';
import s from './page.module.sass';
import { ModalWindow } from '../panda/ModalWindow';
import { Button } from '../Button';

export function Page() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputText, setInputText] = useState('Ввод');

  const changeInput = (e: { target: { value: React.SetStateAction<string> } }) => {
    setInputText(e.target.value);
  };

  return (
    <div className={s.body}>
      <input className={s.input} type="text" value={inputText} onChange={changeInput} />
      <Button
        size="large"
        onClick={() => setIsOpen((state) => !state)}
        label={`${isOpen ? 'Закрыть' : 'Открыть'} модальное окно`}
      />
      {<ModalWindow text={inputText} visible={isOpen} onClose={() => setIsOpen(false)} />}
    </div>
  );
}
