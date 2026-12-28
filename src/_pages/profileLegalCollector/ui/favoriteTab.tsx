'use client';

import { useState } from 'react';
import { ProfileAdCard } from '@/shared/ui/profileAdCard';
import styles from './profileLegalCollector.module.css';
import { MOCK_PROFILE_ADS } from '@/shared/ui/profileAdCard/mockProfileAds';

/**
 * Вкладка избранное
 * в личном кабинете юр лица
 */

export const FavoritTab = () => {
  const [items, setItems] = useState(MOCK_PROFILE_ADS);

  const handleRemoveFavorite = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className={styles.favoriteAndAdsWrapper}>
      {items.map((item) => (
        <ProfileAdCard key={item.id} {...item} isFavorite={true} onToggleFavorite={handleRemoveFavorite} />
      ))}
    </div>
  );
};
