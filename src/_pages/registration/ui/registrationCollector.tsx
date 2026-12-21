'use client';

import { useTranslations } from 'next-intl';
import { useState, useEffect } from 'react';
import { AutoTabs } from '@/features/autoTabs';
import styles from './registrtionCollector.module.css';
import { RegistrationForm } from './registrationForm';
import { CloseButton } from '@/shared/ui/closeButton';
import { cn } from '@/shared/lib';
import { useRouter } from 'next/navigation';

export const RegistrationCollector = () => {
  const router = useRouter();
  const t = useTranslations('icebergMarket');
  const [role, setRole] = useState<1 | 2>(2);
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  useEffect(() => {
    const channel = new BroadcastChannel('auth_channel');
    channel.onmessage = (event) => {
      if (event.data?.type !== 'email_confirm_result') return;

      if (event.data.status === 'success') {
        router.push('/login');
      } else if (event.data.status === 'error') {
        setSubmittedEmail(null);
      }
    };
    return () => channel.close();
  }, [router]);

  const isFormLocked = Boolean(submittedEmail);

  return (
    <div className="container">
      <div className={styles.pageWrapper}>
        {/* Левая карточка с табами и формой (по умолчанию стоит по центру) */}
        <div className={styles.formCardWrapper}>
          <AutoTabs variant="registration" className={styles.autoTabsMargin} />
          <RegistrationForm role={role} onRoleChange={setRole} isLocked={isFormLocked} onSuccess={(email) => setSubmittedEmail(email)} />
        </div>
        {/*Правая карточка с подтверждением */}
        {submittedEmail && (
          <div className={styles.successWindow}>
            <CloseButton onClose={() => setSubmittedEmail(null)} className={styles.closeBut} />
            <span className={styles.icon}>{t('registration.ok')}</span>
            <p className={styles.textInfo}>
              {t('registration.LinkSendOne')} <strong className={cn(styles.mailWeight, styles.textInfo)}>{submittedEmail}</strong>
            </p>
            <p className={styles.textInfo}>{t('registration.LinkSendTwo')}</p>
            <p className={styles.textInfo}>{t('registration.LinkSendThree')}</p>
          </div>
        )}
      </div>
    </div>
  );
};
