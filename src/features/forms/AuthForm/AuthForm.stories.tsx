import type { Meta, StoryObj } from '@storybook/react';
import AuthForm from './AuthForm';

const meta: Meta<typeof AuthForm> = {
  title: 'Forms/AuthForm',
  component: AuthForm,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    mode: {
      control: 'radio',
      options: ['login', 'register'],
      description: 'Режим формы',
    },
  },
} satisfies Meta<typeof AuthForm>;

export default meta;
type Story = StoryObj<typeof AuthForm>;

export const LoginForm: Story = {
  args: {
    mode: 'login',
  },
  parameters: {
    docs: {
      description: {
        story: 'Форма входа в систему с валидацией email и пароля.',
      },
    },
  },
};

export const RegisterForm: Story = {
  args: {
    mode: 'register',
  },
  parameters: {
    docs: {
      description: {
        story: 'Форма регистрации с валидацией всех полей, включая подтверждение пароля.',
      },
    },
  },
};

export const InteractiveForm: Story = {
  args: {
    mode: 'login',
  },
  play: async ({ canvasElement }) => {
    const emailInput = canvasElement.querySelector('input[type="email"]') as HTMLInputElement;
    const passwordInput = canvasElement.querySelector('input[type="password"]') as HTMLInputElement;

    if (emailInput && passwordInput) {
      emailInput.value = 'demo@example.com';
      passwordInput.value = 'password123';

      emailInput.dispatchEvent(new Event('input', { bubbles: true }));
      passwordInput.dispatchEvent(new Event('input', { bubbles: true }));
    }
  },
};
