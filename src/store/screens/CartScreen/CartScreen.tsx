import React from 'react';
import { useTranslation } from 'react-i18next';
import { ProductList } from '../../components/ProductList/ProductList';
import { useCart } from '../../context/CartContext';
import s from './CartScreen.module.sass';

export const CartScreen = () => {
  const { t } = useTranslation();
  const { cartItems, removeFromCart, clearCart, getTotal } = useCart();

  return (
    <div className={s.container}>
      <div className={s.header}>
        <h1 className={s.title}>{t('screens.CartScreen.title')}</h1>
        <div className={s.cartInfo}>
          <span>
            {t('screens.CartScreen.total')}: ${getTotal().toFixed(2)}
          </span>
          <button className={s.clearButton} onClick={clearCart}>
            {t('screens.CartScreen.clear')}
          </button>
        </div>
      </div>

      {cartItems.length === 0 ? (
        <div className={s.emptyCart}>
          <p>{t('screens.CartScreen.empty')}</p>
        </div>
      ) : (
        <div className={s.cartContent}>
          <ProductList products={cartItems} mode="cart" onRemove={removeFromCart} />
        </div>
      )}
    </div>
  );
};
