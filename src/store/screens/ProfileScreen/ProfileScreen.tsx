import React from 'react';
import { useTranslation } from 'react-i18next';
import { ProfileForm } from 'src/features/forms/ProfileForm';
import s from './ProfileScreen.module.sass';

export const ProfileScreen = () => {
  const { t } = useTranslation();

  const handleSubmit = (values: any) => {
    console.log('Profile form submitted:', values);
    // Здесь будет логика сохранения профиля
  };

  return (
    <div className={s.container}>
      <h1 className={s.title}>{t('screens.ProfileScreen.title')}</h1>

      <div className={s.content}>
        <div className={s.formSection}>
          <h2>{t('screens.ProfileScreen.updateProfile.title')}</h2>
          <ProfileForm onSubmit={handleSubmit} />
        </div>

        <div className={s.infoSection}>
          <div className={s.infoCard}>
            <h3>{t('screens.ProfileScreen.changePassword.title')}</h3>
            <p>{t('screens.ProfileScreen.changePassword.success')}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
