import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import s from './Header.module.sass';

export const Header = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { path: '/', key: 'root' },
    { path: '/profile', key: 'profile' },
    { path: '/products', key: 'products' },
    { path: '/cart', key: 'cart' },
  ];

  const getNavItemText = (key: string) => {
    if (key === 'products') return t('screens.ProductsScreen.title');
    if (key === 'cart') return t('screens.CartScreen.title');
    return t(`components.header.${key}`);
  };

  return (
    <header className={s.header}>
      <div className={s.container}>
        <button
          className={s.menuButton}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={t('components.header.nav')}
        >
          ☰
        </button>

        <nav className={`${s.nav} ${isMenuOpen ? s.open : ''}`}>
          <ul className={s.navList}>
            {navItems.map((item) => (
              <li key={item.key} className={s.navItem}>
                <Link
                  to={item.path}
                  className={`${s.navLink} ${location.pathname === item.path ? s.active : ''}`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {getNavItemText(item.key)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={s.userInfo}>
          <span className={s.welcome}>{t('components.login.enter')}</span>
        </div>
      </div>
    </header>
  );
};
