'use client';

import { useState, useEffect, useMemo } from 'react';
import type { MapDrawerState, MapSearchWidgetProps } from '../module/types';
import { catalogRequest } from '@/shared/api/apiMethods/catalog';
import type { PostDetailResponse } from '@/shared/api/apiMethods/catalog';
import type { MapPointOpenFreeMap } from '@/shared/lib';
import { useOpenFreeMapList } from '@/shared/lib/mapHooks/useOpenFreeMapList';
import { ShowListButton } from './parts/showListButton';
import { SearchMapList } from './parts/searchListMap';
import styles from './mapSearchWidget.module.css';

/**
 * Виджет результата поиска по карте
 * встраивается в имеющиеся страницы
 * поиск
 * категория
 * подкатегория
 * прогружается при нажатии показать на карте
 * пути и начальный интерфейс имеет как у страницы-родителя
 */

export const MapSearchWidget = ({ initialSearchData, onCloseMap }: MapSearchWidgetProps) => {
  // Режим отрисовки карты
  const [drawerState, setDrawerState] = useState<MapDrawerState>({ mode: 'map' });
  // Стейт для Состояния В (детальный товар по клику на точку)
  const [selecredProduct, setSelectedProduct] = useState<PostDetailResponse | null>(null);
  const [isProductLoading, setIsProductLoading] = useState<boolean>(false);

  // Вычисляем пропсы для карты из текущего состояния
  const isSplitView = drawerState.mode !== 'map';
  const activePointId = drawerState.mode === 'product' ? String(drawerState.productId) : null;

  // все точки
  const mapPoints = useMemo<MapPointOpenFreeMap[]>(() => {
    return (initialSearchData.posts ?? [])
      .filter((post): post is typeof post & { coordinates: [number, number] } => Array.isArray(post.coordinates) && post.coordinates.length === 2)
      .map((post) => ({
        id: String(post.id),
        coordinates: post.coordinates,
      }));
  }, [initialSearchData.posts]);

  // Переключение кнопки «Показать списком» (3А <-> 3Б)
  const handleToggleList = () => {
    setDrawerState((prev) => (prev.mode === 'list' ? { mode: 'map' } : { mode: 'list' }));
  };

  return (
    <div className={styles.mapWidgetWrapper}>
      <ShowListButton onClick={handleToggleList} isActive={drawerState.mode === 'map'} />

      <div className={styles.mapAndContentWrapper}>
        {/* Карта рендерится всегда*/}
        <SearchMapList points={mapPoints} activePointId={activePointId} isSplitView={isSplitView} onPointClick={(id) => setDrawerState({ mode: 'product', productId: id })} onMapClick={() => setDrawerState({ mode: 'map' })} />
        {/* состояние Б, карта и список */}
        {isSplitView && (
          <aside className={styles.sidePanel}>
            {/* рендер список товаров */}
            {drawerState.mode === 'list' && <div>список товара</div>}

            {/* рендер карточка товара*/}
          </aside>
        )}
        {/* Состояние В, карта и продукт */}
        {drawerState.mode === 'product' && <div>ID товара</div>}
      </div>
    </div>
  );
};
