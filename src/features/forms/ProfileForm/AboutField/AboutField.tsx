import React, { memo } from 'react';
import cn from 'clsx';
import { useTranslation } from 'react-i18next';
import { AboutFieldProps } from '../types';
import s from './AboutField.module.sass';

export const AboutField = memo<AboutFieldProps>(
  ({ className, onChange, onBlur, touched, value, errors, disabled, submitCount }: AboutFieldProps) => {
    const { t } = useTranslation();

    const hasError = errors && (touched || submitCount > 0);
    const validateStatus = hasError ? 'error' : '';
    const charCount = value.length;
    const maxChars = 500;
    const isNearLimit = charCount > maxChars * 0.9;

    return (
      <div
        className={cn(s.root, className, {
          [s.error]: validateStatus === 'error',
          [s.touched]: touched,
          [s.disabled]: disabled,
          [s.nearLimit]: isNearLimit && !hasError,
        })}
      >
        <label htmlFor="about" className={s.label}>
          <span className={s.title}>{t('forms.ProfileForm.about.title') || 'О себе'}</span>
        </label>

        <textarea
          id="about"
          className={s.textarea}
          disabled={disabled}
          name="about"
          onChange={onChange}
          onBlur={onBlur}
          value={value}
          placeholder={t('forms.ProfileForm.about.placeholder') || 'Расскажите о себе'}
          rows={4}
          maxLength={maxChars}
        />

        {hasError && errors && <div className={s.errorMessage}>{errors}</div>}

        <div className={s.infoRow}>
          <div className={s.helpText}>Максимум {maxChars} символов</div>
          <div
            className={cn(s.charCounter, {
              [s.nearLimit]: isNearLimit,
              [s.limitExceeded]: charCount > maxChars,
            })}
          >
            {charCount}/{maxChars}
          </div>
        </div>
      </div>
    );
  }
);

AboutField.displayName = 'AboutField';
