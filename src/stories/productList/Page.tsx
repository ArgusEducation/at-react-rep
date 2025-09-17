import React, { useState } from 'react';
import { ModalWindow } from '../panda/ModalWindow';
import { Button } from '../Button';
import { ProductList } from './ProductList';

export const Page = () => {
  const [isModalVisible, setModalVisible] = useState(false);

  const openModal = () => setModalVisible(true);
  const closeModal = () => setModalVisible(false);

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Страница с модальным окном</h1>
      <br />
      <Button primary label="Открыть модальное окно" onClick={openModal} />
      <ModalWindow visible={isModalVisible} onClose={closeModal}>
        <ProductList />
      </ModalWindow>
    </div>
  );
};
