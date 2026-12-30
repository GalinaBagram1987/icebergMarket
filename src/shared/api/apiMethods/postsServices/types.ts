import type { PostDetailResponse } from '../catalog';

export type ProfilePostItem = PostDetailResponse & {
  favorites?: boolean;
};

/**
 * Входящий тип для запроса постов
 */

export type GetAdsByIdsRequest = {
  ids: string[];
  favorites?: boolean;
};

/**
 * Тип получаемых данных после запроса для всех постов
 */

export type GetAdsByIdsResponse = {
  posts: ProfilePostItem[];
};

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
