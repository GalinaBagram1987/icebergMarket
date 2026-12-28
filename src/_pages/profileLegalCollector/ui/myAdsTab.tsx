'use client';

import { useState } from 'react';
import { ProfileAdCard } from '@/shared/ui/profileAdCard';
import styles from './profileLegalCollector.module.css';
import { MOCK_PROFILE_ADS } from '@/shared/ui/profileAdCard/mockProfileAds';
import { useTranslations } from 'next-intl';

export const MyAdsTabProps = {
  value: string,
  onChange,
  onSubmit,
  onFocus,
};

/**
 * Вкладка мои объявления
 * в личном кабинете юр лица
 */

export const MyAdsTab = () => {
  const t = useTranslations('icebergMarket');
  <div className={styles.searchWrapper}>
    <span>{t('profileLegal.tabsCount', { count: items.length })}</span>
    <form className={styles.searchForm} onSubmit={handleFormSubmit}>
      <input
        type="text"
        name="q" // для Next.js, чтобы query-параметр попал в URL (?q=...)
        value={value}
        required
        placeholder={placeholder}
        className={styles.searchInput}
        onChange={(e) => onChange(e.target.value)}
        onFocus={onFocus}
        onBlur={onBlur}
        disabled={disabled || isLoading}
      />
      {isLoading && <div>{t('mainPage.loading')}</div>}

      <button type="submit" className={styles.searchButton} disabled={disabled || isLoading}>
        {t('mainPage.searchButton')}
      </button>
    </form>
    <div className={styles.favoriteAndAdsWrapper}></div>
  </div>;
};
