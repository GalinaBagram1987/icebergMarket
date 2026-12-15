'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import styles from './registrationForm.module.css';
import { RoleTabs } from '@/features/roleTabs';

export type RegistrationFormProps = {
  role: 1 | 2;
  onRoleChange: (role: 1 | 2) => void;
  isLocked: boolean;
  onSuccess: (email: string) => void;
};

/**
 * Форма регистрации
 */

export const RegistrationForm = ({ role = 2, onRoleChange, isLocked = false, onSuccess }: RegistrationFormProps) => {
  const t = useTranslations('icebergMarket');

  return (
    <form>
      <fieldset disabled={isLocked} className={styles.fieldsetReset}>
        <RoleTabs role={role} onChange={onRoleChange} />
      </fieldset>
    </form>
  );
};
