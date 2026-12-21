'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useState, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { authorizationApi } from '@/shared/api/apiMethods/authorizationSystem';
import type { ConfirmEmailRequest } from '@/shared/api/apiMethods/authorizationSystem';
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

  return <section className="containerContent">{status === 'success' && <div></div>}</section>;
};
