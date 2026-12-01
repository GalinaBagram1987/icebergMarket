import { Suspense } from 'react';
import { SearchBreadcrumbs } from '@/entities/catalog';
import { SearchMapFilter } from '@/features/searchMapFilter';
import { SearchGetResponse } from '@/shared/api/apiMethods/catalog';
import { MapSearchWidget } from '@/widgets/mapSearchWidget';

/**
 * Типы для поиска по карте
 */

export type SearchMapPageCollectorProps = {
  searchResponse: SearchGetResponse;
  activeCategoryId?: string;
  searchQuery?: string;
  // Колбэк для закрытия (возврат на страницу)
  onCloseMap?: () => void;
  t?: (key: string, options?: Record<string, any>) => string;
};

export const SearchMapPageCollector = ({ searchResponse, activeCategoryId, searchQuery }: SearchMapPageCollectorProps) => {
  return (
    <div className="containerContent">
      <SearchBreadcrumbs searchResponse={searchResponse} activeCategoryId={activeCategoryId} searchQuery={searchQuery} />

      <Suspense fallback={null}>
        <SearchMapFilter />
      </Suspense>
      <MapSearchWidget initialSearchData={searchResponse} />
    </div>
  );
};
