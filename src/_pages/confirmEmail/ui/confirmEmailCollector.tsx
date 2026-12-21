'use client';

import { useTranslations } from 'next-intl';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import type { ConfirmStatus } from '../module/types';
import styles from './confirmEmailCollector.module.css';
import { cn } from '@/shared/lib';
import { CloseButton } from '@/shared/ui/closeButton';

type ConfirmEmailCollectorProps = {
  status: ConfirmStatus;
};

export const ConfirmEmailCollector = ({ status }: ConfirmEmailCollectorProps) => {
  const t = useTranslations('icebergMarket');
  const router = useRouter();

  useEffect(() => {
    if (!status) return;

    const channel = new BroadcastChannel('auth_channel');
    channel.postMessage({ type: 'email_confirm_result', status });
    channel.close();

    if (status !== 'success') return;

    const timer = setTimeout(() => {
      router.push('/login');
    }, 3000);

    return () => clearTimeout(timer);
  }, [status, router]);

  return (
    <section className="containerContent">
      {status === 'success' && (
        <div className={cn(styles.card, styles.successPadding)}>
          <CloseButton className={styles.closeButton} onClose={() => router.push('./login')} />
          <span className={styles.successMargin}>{t('registration.ok')}</span>
          <p>{t('registration.eMailOk')}</p>
        </div>
      )}

      {status === 'error' && (
        <div className={cn(styles.card, styles.errorPadding)}>
          <button type="button" onClick={() => router.push('/registration')} className={cn(styles.resertButton, styles.closeButton)}>
            <span>✕</span>
          </button>
          <p>{t('registration.loginPasswordNo')}</p>
        </div>
      )}
    </section>
  );
};
