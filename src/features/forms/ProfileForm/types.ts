import { MutableRefObject } from 'react';

export type ProfileFormValues = {
  name: string;
  about: string;
};

export type ProfileFormErrors = Partial<Record<keyof ProfileFormValues, string>>;
export type ProfileFormTouched = Partial<Record<keyof ProfileFormValues, boolean>>;

export type ProfileFormProps = {
  className?: string;
  disabled?: boolean;
  autoFocusElement?: MutableRefObject<HTMLInputElement | null>;
  onSubmit?: (values: ProfileFormValues) => void;
};

export type NameFieldProps = {
  className?: string;
  disabled?: boolean;
  autoFocusElement?: MutableRefObject<HTMLInputElement | null>;
  submitCount: number;
  touched?: boolean;
  errors?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur: (e: React.FocusEvent<HTMLInputElement>) => void;
  inputRef?: React.Ref<HTMLInputElement>;
};

export type AboutFieldProps = {
  className?: string;
  disabled?: boolean;
  submitCount: number;
  touched?: boolean;
  errors?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onBlur: (e: React.FocusEvent<HTMLTextAreaElement>) => void;
};
