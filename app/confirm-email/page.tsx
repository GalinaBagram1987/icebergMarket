import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { ConfirmEmailCollector } from '@/_pages/confirmEmail';
import { authorizationApi } from '@/shared/api/apiMethods/authorizationSystem';
import type { ConfirmStatus } from '@/_pages/confirmEmail';

/**
 * Типы для страницы подтвержения по почте
 */

type ConfirmEmailProps = {
  searchParams: Promise<{ token?: string }>;
};

/**
 * Страница подтверждения эл почты (маршрут /confirm-email).
 *
 * на нее нет ссылки с основного сайта
 *
 * компонент изменять в /_pages/
 */

export const metadata: Metadata = {
  title: 'Подтверждение email для сайта Айсберг Маркет',
  description: 'Подтверждение email для сайта Айсберг Маркет.',
};

const ConfirmEmail = async ({ searchParams }: ConfirmEmailProps) => {
  const t = await getTranslations('icebergMarket');
  const { token } = await searchParams;

  let status: ConfirmStatus = 'error';

  if (token) {
    try {
      await authorizationApi.confirmEmailRequest({ token });
      status = 'success';
    } catch (err) {
      status = 'error';
    }
  }

  return <ConfirmEmailCollector status={status} />;
};

export default ConfirmEmail;
