import React from 'react';
import { useTranslation } from 'react-i18next';
import { ProductList } from '../../components/ProductList/ProductList';
import { useCart } from '../../context/CartContext';
import s from './ProductsScreen.module.sass';

interface ProductsScreenProps {
  onOpenModal: (mode: 'add' | 'edit', initialData?: any) => void;
}

export const ProductsScreen: React.FC<ProductsScreenProps> = ({ onOpenModal }) => {
  const { t } = useTranslation();
  const { addToCart } = useCart();

  const handleAddToCart = (product: any) => {
    addToCart(product);
    alert(t('screens.ProductsScreen.addedToCart'));
  };

  const handleEditProduct = (product: any) => {
    onOpenModal('edit', product);
  };

  return (
    <div className={s.container}>
      <div className={s.header}>
        <h1 className={s.title}>{t('screens.ProductsScreen.title')}</h1>
        <button className={s.addButton} onClick={() => onOpenModal('add')}>
          {t('screens.ProductsScreen.addProduct')}
        </button>
      </div>

      <div className={s.productGrid}>
        <ProductList onAddToCart={handleAddToCart} onEditProduct={handleEditProduct} />
      </div>
    </div>
  );
};
