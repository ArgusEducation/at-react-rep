import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import styles from './AuthForm.module.sass';
import { AuthFormData, LoginFormData, RegisterFormData, AuthFormProps } from './types';

const AuthForm: React.FC<AuthFormProps> = ({ mode = 'login' }) => {
  const loginSchema = yup.object<LoginFormData>().shape({
    email: yup.string().email('Введите корректный email').required('Email обязателен для заполнения'),
    password: yup
      .string()
      .min(6, 'Пароль должен содержать минимум 6 символов')
      .required('Пароль обязателен для заполнения'),
  });

  const registerSchema = yup.object<RegisterFormData>().shape({
    username: yup
      .string()
      .min(3, 'Имя пользователя должно содержать минимум 3 символа')
      .required('Имя пользователя обязательно для заполнения'),
    email: yup.string().email('Введите корректный email').required('Email обязателен для заполнения'),
    password: yup
      .string()
      .min(6, 'Пароль должен содержать минимум 6 символов')
      .required('Пароль обязателен для заполнения'),
    confirmPassword: yup
      .string()
      .oneOf([yup.ref('password')], 'Пароли должны совпадать')
      .required('Подтверждение пароля обязательно'),
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    reset,
  } = useForm<AuthFormData>({
    resolver: yupResolver(mode === 'login' ? loginSchema : registerSchema) as any,
    mode: 'onChange',
    defaultValues:
      mode === 'login' ? { email: '', password: '' } : { username: '', email: '', password: '', confirmPassword: '' },
  });

  const onSubmit = (data: AuthFormData) => {
    console.log(`Форма ${mode === 'login' ? 'входа' : 'регистрации'}:`, data);

    reset();

    console.log(`Форма ${mode === 'login' ? 'входа' : 'регистрации'} успешно отправлена и очищена!`);
  };

  return (
    <div className={styles.authForm}>
      <h2 className={styles.title}>{mode === 'login' ? 'Вход' : 'Регистрация'}</h2>

      <form onSubmit={handleSubmit(onSubmit)} className={styles.form} noValidate>
        {mode === 'register' && (
          <div className={styles.formGroup}>
            <label htmlFor="username" className={styles.label}>
              Имя пользователя
            </label>
            <input
              id="username"
              type="text"
              className={`${styles.input} ${errors.username ? styles.error : ''}`}
              {...register('username')}
              placeholder="Введите имя пользователя"
            />
            {errors.username && <span className={styles.errorMessage}>{errors.username.message}</span>}
          </div>
        )}

        <div className={styles.formGroup}>
          <label htmlFor="email" className={styles.label}>
            Email
          </label>
          <input
            id="email"
            type="email"
            className={`${styles.input} ${errors.email ? styles.error : ''}`}
            {...register('email')}
            placeholder="Введите email"
          />
          {errors.email && <span className={styles.errorMessage}>{errors.email.message}</span>}
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="password" className={styles.label}>
            Пароль
          </label>
          <input
            id="password"
            type="password"
            className={`${styles.input} ${errors.password ? styles.error : ''}`}
            {...register('password')}
            placeholder="Введите пароль"
          />
          {errors.password && <span className={styles.errorMessage}>{errors.password.message}</span>}
        </div>

        {mode === 'register' && (
          <div className={styles.formGroup}>
            <label htmlFor="confirmPassword" className={styles.label}>
              Подтвердите пароль
            </label>
            <input
              id="confirmPassword"
              type="password"
              className={`${styles.input} ${errors.confirmPassword ? styles.error : ''}`}
              {...register('confirmPassword')}
              placeholder="Подтвердите пароль"
            />
            {errors.confirmPassword && <span className={styles.errorMessage}>{errors.confirmPassword.message}</span>}
          </div>
        )}

        <button type="submit" className={styles.submitButton} disabled={!isValid}>
          {mode === 'login' ? 'Войти' : 'Зарегистрироваться'}
        </button>
      </form>

      <div className={styles.formInfo}>
        {mode === 'login' ? 'Еще нет аккаунта?' : 'Уже есть аккаунт?'}
        <button
          type="button"
          className={styles.switchButton}
          onClick={() => {
            reset();
            console.log(`Переключение на ${mode === 'login' ? 'регистрацию' : 'вход'}`);
          }}
        >
          {mode === 'login' ? 'Зарегистрироваться' : 'Войти'}
        </button>
      </div>
    </div>
  );
};

export default AuthForm;
