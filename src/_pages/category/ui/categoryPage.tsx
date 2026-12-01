import { Suspense } from 'react';

import { CategoryPageProps } from '../model/types';
import { GlobalSearchCatalog } from '@/features/globalSearchCatalog';
import { SubcategoryList } from '@/widgets/subcategoryList';
import { CategoryBreadcrumbs } from '@/entities/catalog';
import { MapLink } from '@/shared/ui/mapLink';
import { PostList } from '@/entities/posts';
import { SortPost } from '@/features/sortPosts';
import { normalizedPostItem } from '@/shared/lib';
import { MapSearchWidget } from '@/widgets/mapSearchWidget';

/**
 * Страница категории типовая
 * Сборка страницы категорий
 */

export const CategoryPage = ({ path, categoryData, postsData, searchParams, t }: CategoryPageProps) => {
  if (!categoryData || !categoryData.category) return null;
  const queryKey = searchParams?.q || '';

  // Создаем нормализованный массив постов прямо в компоненте страницы
  const normalizedPosts = postsData?.posts?.map((post) => normalizedPostItem(post)) || [];

  // Проверяем, включен ли режим карты в URL (?view=map)
  const isMapView = searchParams.view === 'map';

  return (
    <div className="containerContent">
      <CategoryBreadcrumbs currentCategory={categoryData.category} parentCategory={categoryData.category} />
      <Suspense fallback={null}>
        <GlobalSearchCatalog key={queryKey} />
      </Suspense>
      <Suspense fallback={null}>
        <SubcategoryList path={path} />
      </Suspense>

      <Suspense fallback={<div>{t('postsList.fallback')}</div>}>
        {postsData && normalizedPosts.length > 0 ? (
          isMapView ? (
            <MapSearchWidget initialSearchData={postsData} />
          ) : (
            <>
              <div className="l-sortAndMapWrapper">
                <SortPost />
                <MapLink />
              </div>
              <PostList
                postsData={{
                  count: postsData.count || 0,
                  posts: normalizedPosts,
                }}
              />
            </>
          )
        ) : (
          <div>
            <p className="noDataP">{t('postsList.textWarOne')}</p>
          </div>
        )}
      </Suspense>
    </div>
  );
};
