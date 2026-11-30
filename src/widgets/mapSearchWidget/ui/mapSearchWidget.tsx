'use client';

import { useState, useEffect, useMemo } from 'react';
import type { MapDrawerState, MapSearchWidgetProps } from '../module/types';
import { catalogRequest } from '@/shared/api/apiMethods/catalog';
import type { PostDetailResponse } from '@/shared/api/apiMethods/catalog';
import styles from './mapSearchCollector.module.css';
import type { MapPointItem } from '@/shared/lib';

import { useOpenFreeMapList } from '@/shared/lib/mapHooks/useOpenFreeMapList';
import { ShowListButton } from './parts/showListButton';
import { SearchMapList } from './parts/searchListMap';

/**
 * Виджет результата поиска по карте
 * встраивается в имеющиеся страницы
 * поиск
 * категория
 * подкатегория
 * прогружается при нажатии показать на карте
 * пути и начальный интерфейс имеет как у страницы-родителя
 */

export const MapSearchWidget = ({ initialSearchData, onCloseMap, className }: MapSearchWidgetProps) => {
  const [drawerState, setDrawerState] = useState<MapDrawerState>({ mode: 'map' });
  const [mapPoint, setMapPoints] = useState<MapPointItem[]>([]);

  // Стейт для Состояния В (детальный товар по клику на точку)
  const [selecredProduct, setSelectedProduct] = useState<PostDetailResponse | null>(null);
  const [isProductLoading, setIsProductLoading] = useState<boolean>(false);

  useEffect(() => {}, [initialSearchData.posts]);

  return (
    <div className={styles.mapWidgetWrapper}>
      <ShowListButton />
      <SearchMapList />
    </div>
  );
};
