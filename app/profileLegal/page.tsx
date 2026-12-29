import { ProfileLegalCollector } from '@/_pages/profileLegalCollector';
import { cache, Suspense } from 'react';
import { getTranslations } from 'next-intl/server';
import { connection } from 'next/server';
import type { Metadata } from 'next';
import { userServices } from '@/shared/api/apiMethods/usersService/usersService';
import { notFound } from 'next/navigation';

/* Тип для страницы личного кабинета юр лица
 * принимает uid
 */

type ProfileLegalPageAppProps = {
  params: Promise<{
    uid: string;
  }>;
};

type MetadataProfileLegalProps = Pick<ProfileLegalPageAppProps, 'params'>;

// Один вызов на весь рендер запроса (и для generateMetadata, и для контента)
const getProducerProfile = cache(async (uid: string) => {
  return userServices.legalUserDataRequest({ uid });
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
  const resolvedParams = await params;
  const { uid } = resolvedParams;
  const t = await getTranslations('icebergMarket');

  const producerData = await getProducerProfile(uid);
  if (!producerData) {
    return notFound();
  }

  return <ProfileLegalCollector producerData={producerData} t={t} />;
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
