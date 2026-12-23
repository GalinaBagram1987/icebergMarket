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
import { authorizationApi } from '@/shared/api/apiMethods/authorizationSystem';

import { useRouter } from 'next/navigation';

export const LoginForm = () => {
  const t = useTranslations('icebergMarket');
  const router = useRouter();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting, isValid },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
    mode: 'onChange',
  });

  const onSubmit = async (data: LoginFormValues) => {
    try {
      await authorizationApi.loginRequest({ email: data.email, password: data.password });
      router.push('/');
      router.refresh();
    } catch (error) {
      if (error instanceof Error) {
        setError('root', { message: error.message });
      }
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
      <div className={styles.fieldWrapper1}>
        <input id="email" className={cn(styles.inputField, errors.email && styles.inputError)} {...register('email')} />
        <label htmlFor="email" className={styles.m1}>
          {t('login.eMail')}
        </label>
        {errors.email && <div className={styles.errorStyle}>{errors.email.message}</div>}
      </div>

      <div className={styles.fieldWrapper2}>
        <input id="password" className={cn(styles.inputField, errors.password && styles.inputError)} {...register('password')} />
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
