import { CategoryResponse } from '@/shared/api/apiMethods/catalog';
import { SearchGetResponse } from '@/shared/api/apiMethods/catalog';
import type { BackendAttributes } from '@/shared/api/apiMethods/catalog/type';
/**
 * Пропсы для основного компонента категории
 */

export type SubcategoryItem = {
  id: number;
  parent_id: number;
  name: string;
  slug: string;
  path: string;
  is_leaf: boolean;
  attributes?: BackendAttributes;
  count?: number;
};

/**
 * Типы для страницы категорий
 */

export type CategoryPageProps = {
  path: string;
  categoryData: CategoryResponse | null;
  postsData: SearchGetResponse | null;
  searchParams: {
    q?: string;
    searchMode?: 'section' | 'global';
    priceFrom?: string;
    priceTo?: string;
    isNew?: string;
    isUsed?: string;
    onlyWithPhoto?: string;
    sort?: string;
    page?: string;
    view?: string;
  };
  t: (key: string) => string;
};
