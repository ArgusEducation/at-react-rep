export type AuthFormData = {
  email: string;
  password: string;
  username?: string;
  confirmPassword?: string;
};

export type LoginFormData = {
  email: string;
  password: string;
};

export type RegisterFormData = {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export type AuthFormProps = {
  mode: 'login' | 'register';
  onSubmit?: (data: AuthFormData) => void;
};
