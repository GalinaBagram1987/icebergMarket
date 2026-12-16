'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslations } from 'next-intl';
import styles from './registrationForm.module.css';
import { RoleTabs } from '@/features/roleTabs';
import { cn } from '@/shared/lib';
import Link from 'next/link';
import { registrationSchema } from '../module/schema';
import type { RegistrationFormValues } from '../module/schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { InputButton } from '@/shared/ui/inputButtonsUi';
import { authorizationApi } from '@/shared/api/apiMethods/authorizationSystem/authorizationRequest';
import { AiOutlineEye, AiOutlineEyeInvisible } from 'react-icons/ai';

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

  const [isShowPassword, setIsShowPassword] = useState(false);
  const [isShowPasswordTwo, setIsShowPasswordTwo] = useState(false);

  // 1. Инициализируем форму и достаём register, handleSubmit и errors
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting, isValid },
  } = useForm<RegistrationFormValues>({
    resolver: zodResolver(registrationSchema),
    defaultValues: {
      orgName: '',
      login: '',
      password: '',
      passwordTwo: '',
      email: '',
      phone: '',
      agreement: false,
    },
    mode: 'onChange',
  });

  const onSubmit = async (data: RegistrationFormValues) => {
    try {
      await authorizationApi.registrationRequest({
        // orgName: data.orgName,
        username: data.login,
        role,
        password: data.password,
        email: data.email,
        telephone: data.phone,
      });
      onSuccess(data.email);
    } catch (error) {
      if (error instanceof Error) {
        setError('root', { message: error.message });
      }
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <fieldset disabled={isLocked} className={styles.fieldsetReset}>
        <RoleTabs role={role} onChange={onRoleChange} className={styles.roleButMargin} />
        <div className={styles.m1}>
          <input id="orgName" className={cn(styles.inputStyle, errors.orgName && styles.inputError)} {...register('orgName')}></input>
          <label htmlFor="orgName" className={styles.labelForInput}>
            {t('registration.organization')}
          </label>
          {errors.orgName && <div className={styles.errorStyle}>{errors.orgName.message}</div>}
        </div>

        <div className={styles.m1}>
          <input id="login" className={cn(styles.inputStyle, errors.login && styles.inputError)} {...register('login')}></input>
          <label htmlFor="login" className={styles.labelForInput}>
            {t('registration.login')}
          </label>
          {errors.login && <div className={styles.errorStyle}>{errors.login.message}</div>}
        </div>

        <div className={styles.m1}>
          <div className={styles.passwordWrapper}>
            <input id="password" type={isShowPassword ? 'text' : 'password'} className={cn(styles.inputStyle, styles.passwordInput, errors.password && styles.inputError)} {...register('password')} />
            <button type="button" onClick={() => setIsShowPassword((prev) => !prev)} className={styles.eyeButton} aria-label={isShowPassword ? 'Скрыть пароль' : 'Показать пароль'}>
              {isShowPassword ? <AiOutlineEye size={20} /> : <AiOutlineEyeInvisible size={20} />}
            </button>
          </div>

          <label htmlFor="password" className={styles.labelForInput}>
            {t('registration.password')}
          </label>
          {errors.password && <div className={styles.errorStyle}>{errors.password.message}</div>}
        </div>

        <div className={styles.m1}>
          <div className={styles.passwordWrapper}>
            <input id="passwordTwo" type={isShowPasswordTwo ? 'text' : 'password'} className={cn(styles.inputStyle, styles.passwordInput, errors.passwordTwo && styles.inputError)} {...register('passwordTwo')} />
            <button type="button" onClick={() => setIsShowPasswordTwo((prev) => !prev)} className={styles.eyeButton} aria-label={isShowPassword ? 'Скрыть пароль' : 'Показать пароль'}>
              {isShowPasswordTwo ? <AiOutlineEye size={20} /> : <AiOutlineEyeInvisible size={20} />}
            </button>
          </div>

          <label htmlFor="passwordTwo" className={styles.labelForInput}>
            {t('registration.passwordMore')}
          </label>
          {errors.passwordTwo && <div className={styles.errorStyle}>{errors.passwordTwo.message}</div>}
        </div>

        <div className={styles.m1}>
          <input id="email" className={cn(styles.inputStyle, errors.email && styles.inputError)} {...register('email')}></input>
          <label htmlFor="email" className={styles.labelForInput}>
            {t('registration.email')}
          </label>
          {errors.email && <div className={styles.errorStyle}>{errors.email.message}</div>}
        </div>

        <div className={styles.m2}>
          <input id="phone" className={cn(styles.inputStyle, errors.phone && styles.inputError)} {...register('phone')}></input>
          <label htmlFor="phone" className={cn(styles.labelForInput, styles.m2)}>
            {t('registration.phone')}
          </label>
          {errors.phone && <div className={styles.errorStyle}>{errors.phone.message}</div>}
        </div>

        <div className={cn(styles.checkBoxWrapper, styles.m3)}>
          <input type="checkbox" id="agreement" className={styles.checkBoxStyles} {...register('agreement')}></input>
          <label htmlFor="agreement">
            <span className={styles.checkBoxText}>{t('registration.checkBoxOne')}</span>
            <Link href={'/rules-use'} className={styles.checkBoxLink}>
              {t('registration.checkBoxTwo')}
            </Link>
          </label>
        </div>
        <div className={styles.sendButtonClass}>
          {errors.root && <div className={styles.errorStyle}>{errors.root.message}</div>}
          <InputButton type="submit" disabled={!isValid} isLoading={isSubmitting}>
            {t('registration.send')}
          </InputButton>
        </div>
      </fieldset>
    </form>
  );
};
