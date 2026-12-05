'use client';

import { useState, useEffect, useMemo } from 'react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import type { MapDrawerState, MapSearchWidgetProps } from '../module/types';
import { serverFetchAndCachedProduct } from '@/entities/catalog';
import type { PostDetailResponse } from '@/shared/api/apiMethods/catalog';
import type { MapPointOpenFreeMap } from '@/shared/lib';
import { useOpenFreeMapList } from '@/shared/lib/mapHooks/useOpenFreeMapList';
import { ShowListButton } from './parts/showListButton';
import { SearchMapList } from './parts/searchListMap';
import styles from './mapSearchWidget.module.css';
import { normalizedPostItem } from '@/shared/lib';
import { MapPostList } from '@/entities/posts';
import { groupPostsByLocation } from '../lib/groupPostsByLocation';
import { ProductPrewiev } from './parts/productPreview';
import { normalizePostDetail } from '@/shared/lib';
import { LoadingRender } from '@/shared/ui/LoadingRender';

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
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  // Режим отрисовки карты
  const [drawerState, setDrawerState] = useState<MapDrawerState>({ mode: 'map' });
  // Стейт для Состояния В (детальный товар по клику на точку)
  const [selecredProduct, setSelectedProduct] = useState<PostDetailResponse | null>(null);
  const [isProductLoading, setIsProductLoading] = useState<boolean>(false);

  // Вычисляем пропсы для карты из текущего состояния
  const isSplitView = drawerState.mode !== 'map';
  const activePointId = drawerState.mode === 'map' ? null : String(drawerState.pointId);

  // Переключение кнопки «Показать списком» (3А <-> 3Б)
  const handleToggleList = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete('view'); // убираем ?view=map, возвращаемся к обычному списку
    const queryString = params.toString();
    router.push(queryString ? `${pathname}?${queryString}` : pathname);
  };

  const normalizedPosts = useMemo(() => (initialSearchData.posts ?? []).map((post) => normalizedPostItem(post)), [initialSearchData.posts]);

  const { groupedPoints, mapPoints } = useMemo(() => groupPostsByLocation(normalizedPosts), [normalizedPosts]);
  const activePoint = activePointId ? groupedPoints.get(activePointId) : undefined;
  const selectedPosts = useMemo(() => {
    if (drawerState.mode !== 'list') return [];
    return groupedPoints.get(drawerState.pointId)?.posts ?? [];
  }, [drawerState, groupedPoints]);

  // эффект вызывается при нажатии на эл списка. смены состояния на product, запрашиваем данные

  useEffect(() => {
    if (drawerState.mode !== 'product') {
      setSelectedProduct(null);
      return;
    }

    let isCancelled = false;

    const fetchProductDetail = async () => {
      setIsProductLoading(true);
      try {
        const response = await serverFetchAndCachedProduct(drawerState.productId);
        if (!isCancelled && response) {
          // Если у вас используется нормализатор normalizePostDetail — оберните response в него
          setSelectedProduct(response);
        }
      } catch (error) {
        console.error('Ошибка при загрузке товара:', error);
      } finally {
        if (!isCancelled) {
          setIsProductLoading(false);
        }
      }
    };

    fetchProductDetail();

    return () => {
      isCancelled = true;
    };
  }, [drawerState]);

  return (
    <div className={styles.mapWidgetWrapper}>
      <ShowListButton onClick={handleToggleList} isActive={drawerState.mode === 'map'} />

      <div className={styles.mapAndContentWrapper}>
        {/* Карта рендерится всегда*/}
        <SearchMapList points={mapPoints} activePointId={activePointId} isSplitView={isSplitView} onPointClick={(id) => setDrawerState({ mode: 'list', pointId: String(id) })} onMapClick={() => setDrawerState({ mode: 'map' })} />
        {/* состояние Б, карта и список */}
        {isSplitView && (
          <aside className={styles.sidePanel}>
            {/* рендер список товаров */}
            {drawerState.mode === 'list' && activePoint && (
              <div className={styles.rightBock}>
                <MapPostList
                  posts={activePoint.posts}
                  onSelectProduct={(productId) =>
                    setDrawerState({
                      mode: 'product',
                      pointId: activePoint.id,
                      productId: String(productId), // productId в стейте типа string
                    })
                  }
                />
              </div>
            )}

            {/* Состояние В, карта и продукт */}
            {drawerState.mode === 'product' && (
              <div>
                {isProductLoading && (
                  <div>
                    <LoadingRender />
                  </div>
                )}
                {!isProductLoading && selecredProduct && <ProductPrewiev productData={selecredProduct} />}
              </div>
            )}
          </aside>
        )}
      </div>
    </div>
  );
};
