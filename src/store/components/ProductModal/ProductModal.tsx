import React from 'react';
import { useTranslation } from 'react-i18next';
import { ProductForm } from 'src/features/forms/ProductForm/ProductForm';
import s from './ProductModal.module.sass';

interface ProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  mode: 'add' | 'edit';
  initialData?: any;
}

export const ProductModal: React.FC<ProductModalProps> = ({ isOpen, onClose, mode, initialData }) => {
  const { t } = useTranslation();

  const handleSubmit = (data: any) => {
    console.log(`${mode} product:`, data);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className={s.modalOverlay} onClick={onClose}>
      <div className={s.modalContent} onClick={(e) => e.stopPropagation()}>
        <div className={s.modalHeader}>
          <h2>{t(`forms.ProductForm.title${mode === 'add' ? 'Add' : 'Edit'}`)}</h2>
          <button className={s.closeButton} onClick={onClose} aria-label={t('components.CloseModal') || 'Close'}>
            ×
          </button>
        </div>

        <div className={s.modalBody}>
          <ProductForm initialData={initialData} onSubmit={handleSubmit} mode={mode} />
        </div>
      </div>
    </div>
  );
};
