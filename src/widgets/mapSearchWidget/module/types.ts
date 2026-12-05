import type { SearchGetResponse } from '@/shared/api/apiMethods/catalog';
import { AttributeItem } from '@/shared/api/apiMethods/catalog/type';
import { PostDetailResponse } from '@/shared/api/apiMethods/catalog';

/**
 * Состояния показа карты
 *
 * map - Состояние А: чистая карта
 * list - Состояние Б: карта + список справа
 * product  - Состояние В: карта + карточка товара справа
 */

export type MapDrawerState = { mode: 'map' } | { mode: 'list'; pointId: string } | { mode: 'product'; pointId: string; productId: string };

/**
 * Входящие типы поиска по карте
 */

export type MapSearchWidgetProps = {
  // Принимаем весь ответ бэка
  initialSearchData: SearchGetResponse;

  // Колбэк для закрытия (возврат на страницу)
  onCloseMap?: () => void;

  className?: string;
  t?: (key: string, options?: Record<string, any>) => string;
};

/**
 * Тип для списка карты
 */

export type MapPostItemProps = {
  id: string;
  title: string;
  price: number;
  title_image: string;
  category_id: number;
  author_id: string;
  author_name: string;
  author_image: string;
  attributes: AttributeItem[];
  date: number;
  views: number | string;
  description: string;
  coordinates?: [number, number]; // [long, lat]
};

export type ProductPrewievProps = {
  t?: (key: string, options?: Record<string, any>) => string;
  productData: PostDetailResponse;
  onClick?: () => void;
};

// export type SearchGetResponse = {
//   count: number;
//   categories: {
//     [key: string]: {
//       id: number;
//       name: string;
//       slug: string;
//       path: string;
//       count: number;
//     };
//   };
//   posts: {
//     id: string;
//     title: string;
//     price: string | number;
//     date: string;
//     title_image: string;
//     category_id: number;
//     description: string;
//     author_id: string;
//     author_name: string;
//     author_image: string;
//     attributes: BackendAttributes;
//     views: number | string;
//     address: `${string}/${string}/${string}` | string | null; // in this string back return "city/street/house"
//     coordinates: [number, number]; // back returns long / lat
//   }[];
// };

// export type PostDetailResponse = {
//   post_id: string;
//   views: number;
//   price: number;
//   title: string;
//   author_id: string;
//   author: {
//     id: string;
//     name: string;
//     email: string;
//     image: string;
//     date_created: string;
//     full_name: string;
//     telephone: string;
//     description: string;
//     delivery_description: string;
//     address: {
//       city: string;
//       street: string;
//       house: string;
//     };
//     coordinates: [number, number]; // back returns long / lat
//   };
//   attributes: any[];
//   description: string;
//   breadcrumbs: {
//     id: number;
//     name: string;
//     slug: string;
//   }[];
//   images: string[];
//   directory_name: string;
//   posted_at: string;
//   category_id: number;
//   price_list_name: string;
//   title_image: string;
//   is_favourite: boolean;
//   address: {
//     city: string;
//     street: string;
//     house: string;
//   };
//   coordinates: [number, number]; // back returns long / lat
// };

// export type PostDetailResponse = {
//   post_id: string;
//   views: number;
//   price: number;
//   title: string;
//   author_id: string;
//   author: {
//     id: string;
//     name: string;
//     email: string;
//     image: string;
//     date_created: string;
//     full_name: string;
//     telephone: string;
//     description: string;
//     delivery_description: string;
//     address: {
//       city: string;
//       street: string;
//       house: string;
//     };
//     coordinates: [number, number]; // back returns long / lat
//   };
//   attributes: any[];
//   description: string;
//   breadcrumbs: {
//     id: number;
//     name: string;
//     slug: string;
//   }[];
//   images: string[];
//   directory_name: string;
//   posted_at: string;
//   category_id: number;
//   price_list_name: string;
//   title_image: string;
//   is_favourite: boolean;
//   address: {
//     city: string;
//     street: string;
//     house: string;
//   };
//   coordinates: [number, number]; // back returns long / lat
// };
