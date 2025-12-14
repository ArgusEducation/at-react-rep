import React, { useState } from 'react';
import { ModalWindow } from '../panda/ModalWindow';
import { Button } from 'src/store/components/Button/Button';
import { ProductList } from 'src/store/components/ProductList/ProductList';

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
