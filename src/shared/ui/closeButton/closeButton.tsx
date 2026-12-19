import styles from './closeButton.module.css';
import { cn } from '@/shared/lib';

type CloseButtonProps = {
  onClose: () => void;
  className?: string;
};

/**
 * Кнопка закрыть
 * используется в компоннетах
 * отправить почту,
 * подтверждение изменения пароля
 * подтвержение отправки почты
 */

export const CloseButton = ({ onClose, className }: CloseButtonProps) => {
  return (
    <button type="button" onClick={onClose} className={cn(className, styles.button)} aria-label="Закрыть окно">
      <span className={styles.buttonText}>✕</span>
    </button>
  );
};
