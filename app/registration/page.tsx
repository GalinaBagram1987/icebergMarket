import { Metadata } from 'next';
import { RegistrationCollector } from '@/_pages/registration';

/**
 * Страница авторизации (маршрут /authorization).
 *
 * на нее нет ссылки с основного сайта
 *
 * компонент изменять в /_pages/
 */

export const metadata: Metadata = {
  title: 'Страница авторизации Айсберг Маркет',
  description: 'Страница авторизации Айсберг Маркет.',
};

const Registration = () => {
  return <RegistrationCollector />;
};

export default Registration;
