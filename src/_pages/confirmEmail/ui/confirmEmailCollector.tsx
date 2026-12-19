import { authorizationApi } from '@/shared/api/apiMethods/authorizationSystem/authorizationRequest';
import styles from './confirmEmailCollector.module.css';

export const ConfirmEmailCollector = () => {
  await authorizationApi.confirmEmailRequest({ token });
  setStatus('success');

  const channel = new BroadcastChannel('auth_channel');
  channel.postMessage('email_confirmed');
  channel.close();
  return <div></div>;
};
