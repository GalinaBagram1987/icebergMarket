import { useState } from 'react';
import { useTranslations } from 'next-intl';
import styles from './registrationForm.module.css';
import { RoleTabs } from '@/features/roleTabs';

export type RegistrationFormProps = {
  role: 1 | 2;
  onRoleChange: (role: 1 | 2) => void;
};

/**
 * Форма регистрации
 */

export const RegistratonForm = ({ role = 2, onRoleChange }: RegistrationFormProps) => {
  const t = useTranslations('icebergMarket');

  return (
    <form>
      <RoleTabs role={role} onChange={onRoleChange} />
    </form>
  );
};
