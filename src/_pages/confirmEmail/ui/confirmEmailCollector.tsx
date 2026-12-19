import { useState } from 'react';
import { authorizationApi } from '@/shared/api/apiMethods/authorizationSystem';
import type { ConfirmEmailRequest, ConfirmEmailResponse } from '@/shared/api/apiMethods/authorizationSystem';
import type { ConfirmStatus } from '../module/types';
import styles from './confirmEmailCollector.module.css';

export const ConfirmEmailCollector = ({ token }: ConfirmEmailRequest): ConfirmEmailResponse => {
  const [confirm, setConfirm] = useState<ConfirmStatus>('loading');

  await authorizationApi.confirmEmailRequest({ token });
  setStatus('success');

  const channel = new BroadcastChannel('auth_channel');
  channel.postMessage('email_confirmed');
  channel.close();
  return <div></div>;
};
