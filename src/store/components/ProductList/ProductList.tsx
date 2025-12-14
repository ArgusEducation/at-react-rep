import React from 'react';
import { FullProductCard } from '../FullProductCard/FullProductCard';
import { useCart } from '../../context/CartContext';
import s from './ProductList.module.sass';

interface ProductListProps {
  products?: any[];
  mode?: 'list' | 'cart';
  onAddToCart?: (product: any) => void;
  onRemove?: (id: string) => void;
  onEditProduct?: (product: any) => void;
}

export const ProductList: React.FC<ProductListProps> = ({
  products = [],
  mode = 'list',
  onAddToCart,
  onRemove,
  onEditProduct,
}) => {
  const { addToCart, removeFromCart } = useCart();

  const handleAddToCart = (product: any) => {
    if (onAddToCart) {
      onAddToCart(product);
    } else {
      addToCart(product);
    }
  };

  const handleRemove = (id: string) => {
    if (onRemove) {
      onRemove(id);
    } else {
      removeFromCart(id);
    }
  };

  const handleEdit = (product: any) => {
    if (onEditProduct) {
      onEditProduct(product);
    }
  };

  const displayProducts =
    products.length > 0
      ? products
      : Array.from({ length: 10 }, (_, i) => ({
          id: i.toString(),
          name: `Product ${i + 1}`,
          price: (i + 1) * 10,
          src: `https://picsum.photos/200/200?random=${i}`,
          category: 'Category',
          description: 'Product description',
        }));

  return (
    <div className={`${s.productList} ${s[mode]}`}>
      {displayProducts.map((product) => (
        <FullProductCard
          key={product.id}
          {...product}
          onAddToCart={() => handleAddToCart(product)}
          onRemove={() => handleRemove(product.id)}
          onEdit={() => handleEdit(product)}
          showAddButton={mode === 'list'}
          showRemoveButton={mode === 'cart'}
          showEditButton={mode === 'list' && !!onEditProduct}
        />
      ))}
    </div>
  );
};
