'use client';

import { useTranslations } from 'next-intl';
import { cn } from '@/shared/lib';
import styles from './individualLegal.module.css';

/**
 * Типы для таба переключения
 * с ип на физика
 */

export type RoleTabsProps = {
  role: 1 | 2; // 1 - individ, 2 -legal
  onChange: (role: 1 | 2) => void;
  className?: string;
};

/**
 * Таб переключения формы регистрации
 * с физика на ИП
 */

export const RoleTabs = ({ role, onChange, className }: RoleTabsProps) => {
  const t = useTranslations('icebergMarket');

  return (
    <div className={cn(styles.btnGroup, className)}>
      {/* Левая кнопка: заблокирована, при наведении показывает тултип */}
      {/* При разблокировке делаем кнопкой, добавляем onClick={() => onChange(1)} */}
      <span className={cn(styles.btnResert, styles.sizeTab, styles.btnIndividual)}>
        {t('registration.individual')}

        {/* Всплывающая подсказка */}
        <div className={styles.tooltip}>{t('registration.tooltip')}</div>
      </span>

      <button type="button" aria-pressed={role === 2} onClick={() => onChange(2)} className={cn(styles.btnResert, styles.sizeTab, styles.btnLegal)}>
        {t('registration.legal')}
      </button>
    </div>
  );
};
