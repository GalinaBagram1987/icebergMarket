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
      <div>
        <input id="login" {...register('login')} />
        <label htmlFor="email">{t('login.eMail')}</label>
        {errors.login && <div>{errors.login.message}</div>}
      </div>

      <div>
        <input id="password" {...register('password')} />
        <label htmlFor="password">{t('login.password')}</label>
        {errors.password && <div>{errors.password.message}</div>}
      </div>

      <InputButton type="submit" disabled={!isValid} isLoading={isSubmitting}>
        {t('login.interButton')}
      </InputButton>

      <Link href="">{t('login.restoreAccess')}</Link>
    </form>
  );
};
