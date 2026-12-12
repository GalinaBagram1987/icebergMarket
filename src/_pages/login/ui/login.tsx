'use client';

import { useTranslations } from 'next-intl';
import Link from 'next/link';

import { AutoTabs } from '@/features/autoTabs';
import { LoginForm } from './loginForm';

import styles from './login.module.css';

export const LoginCollector = () => {
  const t = useTranslations('icebergMarket');

  return (
    <div className="container">
      <div className={styles.pageWrapper}>
        <div className={styles.dataWrapper}>
          <AutoTabs variant="login" className={styles.autoTabsMargin} />
          <LoginForm />
        </div>

        <div className={styles.textBlock}>
          <span className={styles.textBlockSpan}>{t('login.warningPartOne')}</span>
          <Link href="/rules-site" className={styles.textBlockLink}>
            {t('login.warningLinkOne')}
          </Link>
          <span className={styles.textBlockSpan}>{t('login.warningPartTwo')}</span>
          <Link href="/rules-use" className={styles.textBlockLink}>
            {t('login.warningLinkTwo')}
          </Link>
        </div>
      </div>
    </div>
  );
};
