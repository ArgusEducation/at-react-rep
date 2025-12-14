import React, { useState, useEffect } from 'react';
import { FullProductCard, FullProductCardProps } from 'src/store/components/FullProductCard/FullProductCard';
import { createRandomFullProductCard } from './data';
import { useIntersectionObserver } from './useIntersectionObserver';
import styles from './productList.module.css';

const generateProducts = (count: number): FullProductCardProps[] => {
  return Array.from({ length: count }, createRandomFullProductCard);
};

export const ProductList = () => {
  const [products, setProducts] = useState<FullProductCardProps[]>(() => generateProducts(10));
  const [isLoading, setIsLoading] = useState(false);

  const { elementRef, isIntersecting } = useIntersectionObserver({ threshold: 1.0 });

  useEffect(() => {
    if (isIntersecting && !isLoading) {
      setIsLoading(true);
      setTimeout(() => {
        setProducts((prevProducts) => [...prevProducts, ...generateProducts(5)]);
        setIsLoading(false);
      }, 1000);
    }
  }, [isIntersecting, isLoading]);

  return (
    <div className={styles.list}>
      {products.map((product, index) => (
        <FullProductCard key={index} {...product} />
      ))}
      <div ref={elementRef} className={styles.loader}>
        {isLoading && <p>Загрузка...</p>}
      </div>
    </div>
  );
};
