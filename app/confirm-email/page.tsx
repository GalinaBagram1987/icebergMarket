import { Metadata } from 'next';
import { ConfirmEmailCollector } from '@/_pages/confirmEmail';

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

const ConfirmEmail = () => {
  return <ConfirmEmailCollector />;
};

export default ConfirmEmail;
