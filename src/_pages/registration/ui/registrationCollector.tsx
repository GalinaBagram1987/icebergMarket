'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { AutoTabs } from '@/features/autoTabs';
import styles from './registrtionCollector.module.css';
import { RegistrationForm } from './registrationForm';

export const RegistrationCollector = () => {
  const t = useTranslations('icebergMarket');
  const [role, setRole] = useState<1 | 2>(2);
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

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
            <span>{t('registration.ok')}</span>
            <span>
              {t('registration.LinkSendOne')} <strong>{submittedEmail}</strong>
            </span>
            <span>{t('registration.LinkSendTwo')}</span>
            <span>{t('registration.LinkSendThree')}</span>
          </div>
        )}
      </div>
    </div>
  );
};
