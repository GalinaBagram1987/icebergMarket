'use client';

import { useState } from 'react';
import { ProfileAdCard } from '@/shared/ui/profileAdCard';
import styles from './profileLegalCollector.module.css';
import { MOCK_INDIVIDUAL_USER } from '@/shared/api/apiMethods/usersService/mockForUsersService';

export type FavoritTabProps = {
  ids: string[];
};

/**
 * Вкладка избранное
 * в личном кабинете юр лица
 */

export const FavoritTab = ({ ids }: FavoritTabProps) => {
  const [items, setItems] = useState(MOCK_INDIVIDUAL_USER);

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
