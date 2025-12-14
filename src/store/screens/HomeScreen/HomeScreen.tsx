import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import s from './HomeScreen.module.sass';

export const HomeScreen = () => {
  const { t } = useTranslation();

  const features = [
    {
      title: 'React + TypeScript',
      description: 'Современный стек разработки',
      icon: '⚛️',
      color: '#61DAFB',
    },
    {
      title: 'Redux + Redux Saga',
      description: 'Управление состоянием приложения',
      icon: '🔄',
      color: '#764ABC',
    },
    {
      title: 'GraphQL + Apollo',
      description: 'Современный API для данных',
      icon: '📊',
      color: '#E10098',
    },
    {
      title: 'React Router',
      description: 'Навигация в приложении',
      icon: '📍',
      color: '#CA4245',
    },
    {
      title: 'i18next',
      description: 'Многоязычная поддержка',
      icon: '🌐',
      color: '#4A90E2',
    },
    {
      title: 'Sass/SCSS',
      description: 'Стилизация компонентов',
      icon: '🎨',
      color: '#CC6699',
    },
  ];

  const quickLinks = [
    { path: '/profile', label: t('components.header.profile'), icon: '👤' },
    { path: '/products', label: t('screens.ProductsScreen.title'), icon: '🛒' },
    { path: '/cart', label: t('screens.CartScreen.title'), icon: '🛍️' },
  ];

  return (
    <div className={s.container}>
      <header className={s.hero}>
        <div className={s.heroContent}>
          <h1 className={s.title}>
            <span className={s.gradientText}>{t('screens.HomeScreen.title')}</span>
            <span className={s.wave}>👋</span>
          </h1>
          <p className={s.subtitle}>{t('screens.HomeScreen.welcome')}</p>
          <div className={s.quickLinks}>
            {quickLinks.map((link) => (
              <Link key={link.path} to={link.path} className={s.quickLink}>
                <span className={s.quickLinkIcon}>{link.icon}</span>
                <span className={s.quickLinkText}>{link.label}</span>
              </Link>
            ))}
          </div>
        </div>
        <div className={s.heroImage}>
          <div className={s.codeBlock}>
            <pre className={s.code}>
              {`import { createApp } from 'react';
import { RouterProvider } from 'react-router-dom';
import { Provider } from 'react-redux';
import { I18nextProvider } from 'react-i18next';

const App = () => (
  <Provider store={store}>
    <I18nextProvider i18n={i18n}>
      <RouterProvider router={router} />
    </I18nextProvider>
  </Provider>
);`}
            </pre>
          </div>
        </div>
      </header>

      <section className={s.features}>
        <h2 className={s.sectionTitle}>
          <span className={s.sectionTitleText}>Основные технологии</span>
          <div className={s.titleLine}></div>
        </h2>
        <div className={s.featureGrid}>
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={s.featureCard}
              style={{ '--feature-color': feature.color } as React.CSSProperties}
            >
              <div className={s.featureIcon} style={{ backgroundColor: `${feature.color}20` }}>
                <span className={s.iconEmoji}>{feature.icon}</span>
              </div>
              <h3 className={s.featureTitle}>{feature.title}</h3>
              <p className={s.featureDescription}>{feature.description}</p>
              <div className={s.featureNumber}>0{index + 1}</div>
            </div>
          ))}
        </div>
      </section>

      <section className={s.description}>
        <div className={s.descriptionCard}>
          <div className={s.descriptionHeader}>
            <div className={s.bookIcon}>📚</div>
            <h2 className={s.descriptionTitle}>О курсе</h2>
          </div>
          <div className={s.descriptionContent}>
            {t('screens.HomeScreen.desc')
              .split('\n\n')
              .map((paragraph, index) => (
                <p key={index} className={s.paragraph}>
                  {paragraph.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}
                </p>
              ))}
          </div>
          <div className={s.commands}>
            <h3 className={s.commandsTitle}>Запуск проекта:</h3>
            <div className={s.commandBlock}>
              <code className={s.command}>npm run start:client</code>
              <span className={s.commandDesc}>— запуск клиента</span>
            </div>
            <div className={s.commandBlock}>
              <code className={s.command}>npm run start:server</code>
              <span className={s.commandDesc}>— запуск сервера</span>
            </div>
          </div>
        </div>
      </section>

      <footer className={s.footer}>
        <div className={s.footerContent}>
          <div className={s.footerLogo}>
            <span className={s.logoText}>React Course</span>
            <span className={s.logoSubtext}>by OTUS</span>
          </div>
          <div className={s.footerLinks}>
            <Link to="/" className={s.footerLink}>
              Главная
            </Link>
            <Link to="/profile" className={s.footerLink}>
              Профиль
            </Link>
            <Link to="/products" className={s.footerLink}>
              Товары
            </Link>
            <Link to="/cart" className={s.footerLink}>
              Корзина
            </Link>
          </div>
          <div className={s.footerCopyright}>
            © {new Date().getFullYear()} Учебный проект React курса. Все права защищены.
          </div>
        </div>
      </footer>
    </div>
  );
};
