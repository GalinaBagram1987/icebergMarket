'use client';

import { useTranslations } from 'next-intl';
import Link from 'next/link';
import styles from './autoTabs.module.css';
import { cn } from '@/shared/lib';

export type AutoTabsProps = {
  variant: 'login' | 'registration';
  className?: string;
};

/**
 * кнопки переключения регистрации и входа
 * принимают пропсы и ссылки на страницу *
 */

export const AutoTabs = ({ variant, className }: AutoTabsProps) => {
  const t = useTranslations('icebergMarket');
  return (
    <div className={cn(styles.btnGroup, className)}>
      {/* страница Вход */}
      {variant === 'login' && (
        <>
          <span className={cn(styles.buttonReset, styles.sizeTab, styles.insertButtonLogin)}>{t('login.inter')}</span>

          <Link href={'/registration'} className={cn(styles.buttonReset, styles.sizeTab, styles.regButtonLogin)}>
            {t('login.registr')}
          </Link>
        </>
      )}

      {/* страница Регистрация */}
      {variant === 'registration' && (
        <>
          <Link href={'/login'} className={cn(styles.buttonReset, styles.sizeTab, styles.insertButtonRegistration)}>
            {t('login.inter')}
          </Link>

          <span className={cn(styles.buttonReset, styles.sizeTab, styles.regButtonRegistration)}>{t('login.registr')}</span>
        </>
      )}
    </div>
  );
};
