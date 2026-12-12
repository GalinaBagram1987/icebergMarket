import { Metadata } from 'next';
import { LoginCollector } from '@/_pages/login';

/**
 * Типы для страницы входа
 */

/**
 * Страница входа
 * на нее нет ссылки с основного сайта
 * высылается отдельно менеджером
 * Вся редакция в сборке /_pages/Login/login.tsx
 */

export const metadata: Metadata = {
  title: 'Страница входа Айсберг Маркет',
  description: 'Страница входа Айсберг Маркет',
};

const LoginPage = () => {
  return <LoginCollector />;
};

export default LoginPage;
