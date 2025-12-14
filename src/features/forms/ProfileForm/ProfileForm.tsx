import React, { memo, useState, useRef, useCallback } from 'react';
import cn from 'clsx';
import { ProfileFormProps, ProfileFormValues, ProfileFormErrors, ProfileFormTouched } from './types';
import { NameField } from './NameField';
import s from './ProfileForm.module.sass';
import { AboutField } from './AboutField';

export const ProfileForm = memo<ProfileFormProps>(({ className, onSubmit, disabled = false }: ProfileFormProps) => {
  const formRef = useRef<HTMLFormElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const [submitCount, setSubmitCount] = useState(0);
  const [values, setValues] = useState<ProfileFormValues>({
    name: '',
    about: '',
  });
  const [errors, setErrors] = useState<ProfileFormErrors>({});
  const [touched, setTouched] = useState<ProfileFormTouched>({});

  const validateForm = useCallback((): boolean => {
    const newErrors: ProfileFormErrors = {};

    if (!values.name.trim()) {
      newErrors.name = 'Имя обязательно для заполнения';
    } else if (values.name.length < 2) {
      newErrors.name = 'Имя должно содержать минимум 2 символа';
    } else if (values.name.length > 50) {
      newErrors.name = 'Имя не должно превышать 50 символов';
    }

    if (values.about && values.about.length > 500) {
      newErrors.about = 'Описание не должно превышать 500 символов';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [values]);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target;
      setValues((prev) => ({ ...prev, [name]: value }));

      if (errors[name as keyof ProfileFormValues]) {
        setErrors((prev) => ({ ...prev, [name]: undefined }));
      }
    },
    [errors]
  );

  const handleBlur = useCallback(
    (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name } = e.target;
      setTouched((prev) => ({ ...prev, [name]: true }));

      validateForm();
    },
    [validateForm]
  );

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      setSubmitCount((prev) => prev + 1);
      setTouched({ name: true, about: true });

      if (validateForm()) {
        console.log('Данные формы:', values);

        if (onSubmit) {
          onSubmit(values);
        }

        setValues({ name: '', about: '' });
        setErrors({});
        setTouched({});
        setSubmitCount(0);

        if (nameInputRef.current) {
          nameInputRef.current.focus();
        }

        console.log('Форма очищена и готова для нового заполнения');
      } else {
        console.log('Ошибки валидации:', errors);
      }
    },
    [values, onSubmit, errors, validateForm]
  );

  return (
    <form ref={formRef} onSubmit={handleSubmit} className={cn(s.root, className)} noValidate>
      <NameField
        inputRef={nameInputRef}
        onBlur={handleBlur}
        onChange={handleChange}
        value={values.name}
        errors={errors.name}
        submitCount={submitCount}
        touched={touched.name}
        disabled={disabled}
      />
      <AboutField
        onBlur={handleBlur}
        onChange={handleChange}
        value={values.about}
        errors={errors.about}
        submitCount={submitCount}
        touched={touched.about}
        disabled={disabled}
      />

      <div className={s.actions}>
        <button type="submit" className={s.submitButton} disabled={disabled}>
          Сохранить
        </button>
        <button
          type="button"
          className={s.resetButton}
          onClick={() => {
            setValues({ name: '', about: '' });
            setErrors({});
            setTouched({});
            setSubmitCount(0);
            console.log('Форма очищена вручную');
          }}
          disabled={disabled}
        >
          Очистить
        </button>
      </div>

      <div className={s.formInfo}>
        <div className={s.charCount}>Символов в описании: {values.about.length}/500</div>
      </div>
    </form>
  );
});

ProfileForm.displayName = 'ProfileForm';
