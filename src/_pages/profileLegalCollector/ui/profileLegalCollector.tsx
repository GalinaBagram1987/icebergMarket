'use client';

import { useState } from 'react';
import { FiStar, FiList, FiMail, FiUser } from 'react-icons/fi'; // Feather (тонкие линии)
import styles from './profileLegalCollector.module.css';
import { useTranslations } from 'next-intl';
import type { TabItem } from '@/shared/ui/profileTabs';
import { ProfileTabs } from '@/shared/ui/profileTabs';
import { FavoritTab } from './favoriteTab';
import type { ProfileLegalCollectorProps } from '../module/types';
import { parsedIdsString } from '@/shared/lib';

export const ProfileLegalCollector = ({ userData, pubProducerData }: ProfileLegalCollectorProps) => {
  const t = useTranslations('icebergMarket');

  const [activeTab, setActiveTab] = useState('favorites');

  const tabs: TabItem[] = [
    { id: 'favorites', label: t('profileLegal.favorites'), icon: <FiStar size={18} /> },
    { id: 'ads', label: t('profileLegal.myAds'), icon: <FiList size={18} /> },
    { id: 'messages', label: t('profileLegal.messages'), icon: <FiMail size={18} /> },
    { id: 'profile', label: t('profileLegal.profile'), icon: <FiUser size={18} /> },
  ];

  const { favourites } = userData;
  const { posts } = pubProducerData;

  const IdsFavoriteArray = parsedIdsString(favourites);
  const IdsPostsArray = parsedIdsString(posts);

  return (
    <div className={styles.pageWrapper}>
      <ProfileTabs tabs={tabs} activeId={activeTab} onChange={setActiveTab} />
      {/*Избранное */}
      {activeTab === 'favorites' && <FavoritTab ids={IdsFavoriteArray} />}
      {/*Мои объявления*/}
      {activeTab === 'ads' && <div>Мои объявления</div>}
      {/*Сообщения */}
      {activeTab === 'messages' && <div>Сообщения</div>}
      {/*Профиль */}
      {activeTab === 'profile' && <div>Профиль</div>}
    </div>
  );
};
