import { ProfileLegalCollector } from '@/_pages/profileLegalCollector';
import { cache, Suspense } from 'react';
import { getTranslations } from 'next-intl/server';
import { connection } from 'next/server';
import type { Metadata } from 'next';
import { userServices } from '@/shared/api/apiMethods/usersService/usersService';
import { notFound } from 'next/navigation';
import type { GetUserResponse, ProviderUserType } from '@/shared/api/apiMethods/usersService/types';
import { promise } from 'zod';

/* Тип для страницы личного кабинета юр лица
 * принимает uid
 */

type ProfileLegalPageAppProps = {
  params: Promise<{
    uid: string;
  }>;
};

type MetadataProfileLegalProps = Pick<ProfileLegalPageAppProps, 'params'>;

const isProviderUser = (user: GetUserResponse): user is ProviderUserType => {
  return 'name' in user;
};

// Кэшируем Один вызов на весь рендер запроса (и для generateMetadata, и для контента)
const getProducerProfile = cache(async (uid: string) => {
  return userServices.legalUserDataRequest({ uid });
});

// Кэшируем вызов с избранным
const getCurrentUser = cache(async () => {
  return userServices.getUserRequest();
});

/**
 * Динамические метаданные страницы товара.
 */

export const generateMetadata = async ({ params }: MetadataProfileLegalProps): Promise<Metadata> => {
  const { uid } = await params;
  const producerData = await getProducerProfile(uid);
  const displayName = producerData?.name || producerData?.full_name;

  if (!displayName) {
    return {
      title: 'Личный кабинет не загружается',
      description: 'Личный кабинет не загружается.',
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  return {
    title: `Кабинет ${displayName} — Айсберг Маркет`,
    description: `Кабинет ${displayName}.`,
  };
};

/**
 * Для некс переносим асинхронную логику отдельно, чтобы потом обвернуть все в suspense
 */

const ProfileLegalPageContent = async ({ params }: ProfileLegalPageAppProps) => {
  // живое соединение, чтобы Next.js сразу переключил роут в динамический режим
  await connection();
  const { uid } = await params;

  const [producerData, userData] = await Promise.all([getProducerProfile(uid), getCurrentUser()]);

  if (!producerData || !userData || !isProviderUser(userData)) {
    return notFound();
  }

  return <ProfileLegalCollector userData={userData} pubProducerData={producerData} />;
};

/**
 * Динамическая страница каталога товара по ID
 */

const ProfileLegalPageApp = async ({ params }: ProfileLegalPageAppProps) => {
  return (
    <Suspense fallback={null}>
      <ProfileLegalPageContent params={params} />
    </Suspense>
  );
};

export default ProfileLegalPageApp;
