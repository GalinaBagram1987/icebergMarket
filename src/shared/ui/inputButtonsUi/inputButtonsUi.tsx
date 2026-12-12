import { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '../../lib';
import styles from './inputButtonsUi.module.css';

export interface InputButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  isLoading?: boolean;
  className?: string;
}

/**
 * UI к кнопкам Войти, Отправить, Восстановить доступ
 * внутрь передается текст и ссылка на действие
 */

export const InputButton = ({ children, className, disabled, isLoading = false, type = 'button', ...props }: InputButtonProps) => {
  return (
    <button type={type} disabled={disabled || isLoading} className={cn(className, styles.inputButtonsStyles)} {...props}>
      {children}
    </button>
  );
};
