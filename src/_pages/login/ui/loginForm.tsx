'use client';

import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { loginSchema } from '../module/schema';
import Link from 'next/link';
import type { LoginFormValues } from '../module/schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { cn } from '@/shared/lib';
import { InputButton } from '@/shared/ui/inputButtonsUi';
import styles from './loginForm.module.css';

export const LoginForm = () => {
  const t = useTranslations('icebergMarket');
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      login: '',
      password: '',
    },
    mode: 'onBlur',
  });

  const onSubmit = async (data: LoginFormValues) => {
    // Вызов запроса из shared/api с типизированными данными data
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
      <div className={styles.fieldWrapper1}>
        <input id="login" className={cn(styles.inputField)} {...register('login')} />
        <label htmlFor="login" className={styles.m1}>
          {t('login.eMail')}
        </label>
        {errors.login && <div className={styles.errorStyle}>{errors.login.message}</div>}
      </div>

      <div className={styles.fieldWrapper2}>
        <input id="password" className={cn(styles.inputField)} {...register('password')} />
        <label htmlFor="password" className={styles.m2}>
          {t('login.password')}
        </label>
        {errors.password && <div className={styles.errorStyle}>{errors.password.message}</div>}
      </div>

      <InputButton type="submit" disabled={!isValid} isLoading={isSubmitting} className={styles.mb1}>
        {t('login.interButton')}
      </InputButton>

      <Link href="">{t('login.restoreAccess')}</Link>
    </form>
  );
};
