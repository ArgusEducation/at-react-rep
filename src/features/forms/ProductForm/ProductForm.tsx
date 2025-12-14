import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import s from './ProductForm.module.sass';

interface ProductFormData {
  price: number;
  src: string;
  category: string;
  name: string;
  description: string;
  count: number;
}

interface ProductFormErrors {
  price?: string;
  src?: string;
  category?: string;
  name?: string;
  description?: string;
  count?: string;
}

interface ProductFormProps {
  initialData?: ProductFormData;
  onSubmit: (data: ProductFormData) => void;
  mode: 'add' | 'edit';
}

const initialFormData: ProductFormData = {
  price: 0,
  src: '',
  category: '',
  name: '',
  description: '',
  count: 0,
};

export const ProductForm = ({ initialData, onSubmit, mode }: ProductFormProps) => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState<ProductFormData>(initialData || initialFormData);
  const [errors, setErrors] = useState<ProductFormErrors>({});

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
  }, [initialData]);

  const validateForm = (): boolean => {
    const newErrors: ProductFormErrors = {};

    if (formData.price <= 0) {
      newErrors.price = t('forms.ProductForm.priceError');
    }

    if (formData.src.trim() !== '') {
      try {
        new URL(formData.src);
      } catch {
        newErrors.src = t('forms.ProductForm.urlError');
      }
    }

    // Валидация категории
    if (!formData.category.trim()) {
      newErrors.category = t('validation.required');
    } else if (formData.category.length < 2) {
      newErrors.category = t('validation.minLength', { count: 2 });
    }

    // Валидация названия
    if (!formData.name.trim()) {
      newErrors.name = t('validation.required');
    } else if (formData.name.length < 3) {
      newErrors.name = t('validation.minLength', { count: 3 });
    }

    // Валидация описания
    if (!formData.description.trim()) {
      newErrors.description = t('validation.required');
    } else if (formData.description.length < 10) {
      newErrors.description = t('validation.minLength', { count: 10 });
    }

    // Валидация количества
    if (formData.count < 0) {
      newErrors.count = t('forms.ProductForm.countError');
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === 'number' ? Number(value) : value,
    }));

    // Очищаем ошибку при изменении поля
    if (errors[name as keyof ProductFormErrors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      const action = mode === 'add' ? 'forms.ProductForm.addedSuccess' : 'forms.ProductForm.editedSuccess';
      console.log(`${t(action)}:`, formData);
      console.log(`${t(`forms.ProductForm.title${mode === 'add' ? 'Add' : 'Edit'}`)}:`, formData);
      onSubmit(formData);
      resetForm();
    } else {
      console.log(`${t('validation.errors')}:`, errors);
    }
  };

  const resetForm = () => {
    setFormData(initialFormData);
    setErrors({});
    console.log(t('forms.ProductForm.formCleared'));
  };

  return (
    <form className={s.productForm} onSubmit={handleSubmit}>
      <h2 className={s.formTitle}>{t(`forms.ProductForm.title${mode === 'add' ? 'Add' : 'Edit'}`)}</h2>

      <div className={s.formGroup}>
        <label htmlFor="name">
          {t('forms.ProductForm.name')} <span className={s.required}>*</span>
        </label>
        <input
          id="name"
          name="name"
          type="text"
          value={formData.name}
          onChange={handleChange}
          className={errors.name ? s.error : ''}
          placeholder={t('forms.ProductForm.namePlaceholder')}
        />
        {errors.name && <span className={s.errorMessage}>{errors.name}</span>}
      </div>

      <div className={s.formGroup}>
        <label htmlFor="category">
          {t('forms.ProductForm.category')} <span className={s.required}>*</span>
        </label>
        <input
          id="category"
          name="category"
          type="text"
          value={formData.category}
          onChange={handleChange}
          className={errors.category ? s.error : ''}
          placeholder={t('forms.ProductForm.categoryPlaceholder')}
        />
        {errors.category && <span className={s.errorMessage}>{errors.category}</span>}
      </div>

      <div className={s.formGroup}>
        <label htmlFor="price">
          {t('forms.ProductForm.price')} <span className={s.required}>*</span>
        </label>
        <input
          id="price"
          name="price"
          type="number"
          min="0"
          step="0.01"
          value={formData.price}
          onChange={handleChange}
          className={errors.price ? s.error : ''}
          placeholder={t('forms.ProductForm.pricePlaceholder')}
        />
        {errors.price && <span className={s.errorMessage}>{errors.price}</span>}
      </div>

      <div className={s.formGroup}>
        <label htmlFor="count">{t('forms.ProductForm.count')}</label>
        <input
          id="count"
          name="count"
          type="number"
          min="0"
          value={formData.count}
          onChange={handleChange}
          className={errors.count ? s.error : ''}
          placeholder={t('forms.ProductForm.countPlaceholder')}
        />
        {errors.count && <span className={s.errorMessage}>{errors.count}</span>}
      </div>

      <div className={s.formGroup}>
        <label htmlFor="src">{t('forms.ProductForm.src')}</label>
        <input
          id="src"
          name="src"
          type="url"
          value={formData.src}
          onChange={handleChange}
          className={errors.src ? s.error : ''}
          placeholder={t('forms.ProductForm.srcPlaceholder')}
        />
        {errors.src && <span className={s.errorMessage}>{errors.src}</span>}
      </div>

      <div className={s.formGroup}>
        <label htmlFor="description">
          {t('forms.ProductForm.description')} <span className={s.required}>*</span>
        </label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          className={`${s.textarea} ${errors.description ? s.error : ''}`}
          placeholder={t('forms.ProductForm.descriptionPlaceholder')}
          rows={4}
        />
        {errors.description && <span className={s.errorMessage}>{errors.description}</span>}
      </div>

      <div className={s.formActions}>
        <button type="submit" className={s.submitButton}>
          {t(mode === 'add' ? 'forms.ProductForm.submitAdd' : 'forms.ProductForm.submitEdit')}
        </button>
        <button type="button" onClick={resetForm} className={s.resetButton}>
          {t('forms.ProductForm.reset')}
        </button>
      </div>
    </form>
  );
};
