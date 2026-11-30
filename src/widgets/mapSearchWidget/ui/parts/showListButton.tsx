'use client';

import type { ButtonHTMLAttributes } from 'react';
import { useTranslations } from 'next-intl';
import styles from './parts.module.css';

/**
 * Тип для кнопки показать карту
 */

type ShowListButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  isActive?: boolean;
};

/**
 * Кнопка показать картy виджета карта
 */

export const ShowListButton = ({ isActive = false, ...props }: ShowListButtonProps) => {
  const t = useTranslations('icebergMarket'); // клиентский перевод

  return (
    <button type="button" aria-pressed={isActive} className={styles.burgerButton} {...props}>
      <div className={styles.burgerElement}>
        <span className={styles.burgerLine} />
        <span className={styles.burgerLine} />
        <span className={styles.burgerLine} />
      </div>
      <p className={styles.burgerText}>{t('searchMap.showList')}</p>
    </button>
  );
};
