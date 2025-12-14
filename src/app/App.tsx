import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Header } from '../store/components/Header/Header';
import { ProfileScreen } from '../store/screens/ProfileScreen/ProfileScreen';
import { ProductsScreen } from '../store/screens/ProductsScreen/ProductsScreen';
import { CartScreen } from '../store/screens/CartScreen/CartScreen';
import { HomeScreen } from '../store/screens/HomeScreen/HomeScreen';
import { ProductModal } from '../store/components/ProductModal/ProductModal';
import { CartProvider } from '../store/context/CartContext';
import s from './App.module.sass';
import { I18nextProvider } from 'react-i18next';
import i18n from '../localization/i18n';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'add' | 'edit'>('add');
  const [modalInitialData, setModalInitialData] = useState<any>(undefined);

  const openModal = (mode: 'add' | 'edit', initialData?: any) => {
    setModalMode(mode);
    setModalInitialData(initialData);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setModalInitialData(undefined);
  };

  return (
    <I18nextProvider i18n={i18n}>
      <BrowserRouter>
        <CartProvider>
          <div className={s.app}>
            <Header />
            <main className={s.main}>
              <Routes>
                <Route path="/" element={<HomeScreen />} />
                <Route path="/profile" element={<ProfileScreen />} />
                <Route path="/products" element={<ProductsScreen onOpenModal={openModal} />} />
                <Route path="/cart" element={<CartScreen />} />
              </Routes>
            </main>

            <ProductModal isOpen={isModalOpen} onClose={closeModal} mode={modalMode} initialData={modalInitialData} />
          </div>
        </CartProvider>
      </BrowserRouter>
    </I18nextProvider>
  );
}

export default App;
