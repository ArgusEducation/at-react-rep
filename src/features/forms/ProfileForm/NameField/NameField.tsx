import React, { memo } from 'react';
import cn from 'clsx';
import { useTranslation } from 'react-i18next';
import { NameFieldProps } from '../types';
import s from './NameField.module.sass';

export const NameField = memo<NameFieldProps>(
  ({ className, onChange, onBlur, touched, value, errors, disabled, submitCount, inputRef }: NameFieldProps) => {
    const { t } = useTranslation();

    const hasError = errors && (touched || submitCount > 0);
    const validateStatus = hasError ? 'error' : '';

    return (
      <div
        className={cn(s.root, className, {
          [s.error]: validateStatus === 'error',
          [s.touched]: touched,
          [s.disabled]: disabled,
        })}
      >
        <label htmlFor="name" className={s.label}>
          <span className={s.title}>{t('forms.ProfileForm.name.title') || 'Имя'}</span>
          <span className={s.required}>*</span>
        </label>

        <div className={s.inputWrapper}>
          <div className={s.prefix}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </div>

          <input
            ref={inputRef}
            id="name"
            type="text"
            className={s.input}
            disabled={disabled}
            name="name"
            onChange={onChange}
            onBlur={onBlur}
            value={value}
            placeholder={t('forms.ProfileForm.name.placeholder') || 'Введите ваше имя'}
            autoFocus
            data-cy="name-input"
            maxLength={50}
          />
        </div>

        {hasError && errors && <div className={s.errorMessage}>{errors}</div>}

        <div className={s.helpText}>Минимум 2 символа, максимум 50 символов</div>
      </div>
    );
  }
);

NameField.displayName = 'NameField';
