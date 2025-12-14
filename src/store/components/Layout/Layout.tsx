import React from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from '../Header/Header';
import s from './Layout.module.sass';

interface LayoutProps {
  children?: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className={s.layout}>
      <Header />
      <main className={s.main}>
        <Outlet />
        {children}
      </main>
      <footer className={s.footer}>
        <p>© 2024 Магазин товаров. Все права защищены.</p>
      </footer>
    </div>
  );
};
