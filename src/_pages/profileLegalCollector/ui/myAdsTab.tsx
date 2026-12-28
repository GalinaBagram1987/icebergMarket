'use client';

import { useState } from 'react';
import { ProfileAdCard } from '@/shared/ui/profileAdCard';
import styles from './profileLegalCollector.module.css';
import { MOCK_PROFILE_ADS } from '@/shared/ui/profileAdCard/mockProfileAds';
import { useTranslations } from 'next-intl';

/**
 * Вкладка мои объявления
 * в личном кабинете юр лица
 */

export const MyAdsTab = () => {
  const t = useTranslations('icebergMarket');
  <div className={styles.searchWrapper}>
    <span>{t('profileLegal.tabsCount', { count: items.length })}</span>
  </div>;
};
