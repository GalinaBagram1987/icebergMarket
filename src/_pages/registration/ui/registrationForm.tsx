'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import styles from './registrationForm.module.css';
import { RoleTabs } from '@/features/roleTabs';
import { cn } from '@/shared/lib';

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
        <input id='orgName'></input>
        <label htmlFor='orgName' className={cn(styles. , styles.m1)}>{t('registration.organization')}</label>
        <input id='login'></input>
        <label htmlFor='login' className={cn(styles. , styles.m1)}>{t('registration.login')}</label>
        <input id='password'></input>
        <label htmlFor='password' className={cn(styles. , styles.m1)}>{t('registration.password')}</label>
        <input id='passwordTwo'></input>
        <label htmlFor='passwordTwo' className={cn(styles. , styles.m1)}>{t('registration.passwordMore')}</label>
        <input id='email'></input>
        <label htmlFor='email' className={cn(styles. , styles.m1)}>{t('registration.email')}</label>
        <input id='phone'></input>
        <label htmlFor='phone' className={cn(styles. , styles.m2)}>{t('registration.phone')}</label>
        
        <input type="checkbox" id='agreement'></input>
        <label htmlFor='agreement' className={cn(styles. , styles.m3)}>{t('registration.checkBoxOne')}{t('registration.checkBoxTwo')}</label>
      </fieldset>
    </form>
  );
};
