import { apiWithInterceptors } from '../../configApi';
import type { BackendCategory, MainCatalog, CategoryResponse } from './type';
import type { SearchPostsRequestBody, SearchGetResponse } from './type';
import type { GetPostDetailRequestBody, PostDetailResponse } from './type';

/**
 * Объект в котором написаны функции запросов к бэку
 * для получения данных каталога
 */
export const catalogRequest = {
  /**
   * Получить данные одной категории
   * @param path - эндпоинт '/posts/${path}/'
   * обращение  в компоненте
   * data.category.name - к данным категории
   * data.category.categories - массив детей если они есть
   */

  getCategory: async (path: string): Promise<CategoryResponse> => {
    // Предохранитель от системных запросов, возвращ путые данные с вашим типом CategoryResponse
    if (path.includes('favicon') || path.includes('.well-known')) {
      console.log('[AXIOS PREVENT] Заблокирован системный запрос к бэкенду:', path);
      return {
        category: {
          id: 0,
          parent_id: null,
          name: '',
          slug: '',
          path: '',
          is_leaf: true,
          attributes: [],
        },
        categories: [], // Пустой массив, чтобы дочерний .map() не падал на клиенте
      };
    }
    // =========================================================================
    // ВРЕМЕННАЯ ЗАГЛУШКА ДЛЯ КАТЕГОРИЙ — ИСПРАВЛЕНО
    // =========================================================================
    // const useStub = true;

    // if (useStub) {
    //   console.log('[MOCK GET CATEGORY] Возвращаем структуру категории для пути:', path);
    //   return {
    //     category: {
    //       id: 40,
    //       parent_id: null,
    //       name: 'Авто-мото',
    //       slug: 'avto-moto',
    //       path: 'avto-moto',
    //       is_leaf: false,
    //       attributes: [],
    //     },
    //     categories: [
    //       {
    //         id: 41,
    //         parent_id: 40,
    //         name: 'Шины и диски',
    //         slug: 'shiny-i-diski',
    //         path: 'avto-moto/shiny-i-diski',
    //         is_leaf: false,
    //         attributes: [],
    //       },
    //     ],
    //   };
    // }
    // =========================================================================
    // THE END MOCK
    // =========================================================================
    const requestPath = `posts/${path}`;

    console.log('[GET CATEGORY] path:', path);
    console.log('[GET CATEGORY] baseURL:', apiWithInterceptors.defaults.baseURL);
    console.log(
      '[GET CATEGORY] full URL:',
      apiWithInterceptors.getUri({
        method: 'GET',
        url: requestPath,
      }),
    );

    const { data } = await apiWithInterceptors.get<CategoryResponse>(`posts/${path}`);
    return data;
  },

  /**
   * Получить данные одной подкатегории
   * @param path - эндпоинт '/posts/${path}/${path}'
   * обращение  в компоненте
   * data.category.name - к данным категории
   * data.categories - массив детей если они есть
   */

  getSubCategory: async (path: string): Promise<CategoryResponse> => {
    // Предохранитель от системных запросов, возвращающий пустые данные под ваш тип SubcategoryResponse
    if (path.includes('favicon') || path.includes('.well-known')) {
      console.log('[AXIOS PREVENT] Заблокирован системный запрос к бэкенду:', path);
      return {
        category: {
          id: 0,
          parent_id: null,
          name: '',
          slug: '',
          path: '',
          is_leaf: true,
          attributes: [],
        },
        categories: [], // Пустой массив, чтобы дочерний .map() не падал на клиенте
      };
    }

    // =========================================================================
    // ВРЕМЕННАЯ ЗАГЛУШКА ДЛЯ ПОДКАТЕГОРИЙ — удалить, когда бэкенд заработает
    // =========================================================================
    // const useStub = true;

    // if (useStub) {
    //   console.log('[MOCK GET SUB-CATEGORY] Возвращаем заглушку для пути:', path);

    //   // Проверяем, насколько глубоко зашел пользователь
    //   if (path.includes('kolpaki')) {
    //     return {
    //       category: {
    //         id: 42,
    //         parent_id: 41,
    //         name: 'Колпаки',
    //         slug: 'kolpaki',
    //         path: 'avto-moto/shiny-i-diski/kolpaki',
    //         is_leaf: true, // это самый глубокий уровень
    //         attributes: [],
    //       },
    //       categories: [], // детей больше нет
    //     };
    //   }

    //   // По умолчанию считаем, что мы на уровне "avto-moto/shiny-i-diski"
    //   return {
    //     category: {
    //       id: 41,
    //       parent_id: 40,
    //       name: 'Шины и диски',
    //       slug: 'shiny-i-diski',
    //       path: 'avto-moto/shiny-i-diski',
    //       is_leaf: false,
    //       attributes: [],
    //     },
    //     categories: [
    //       {
    //         id: 42,
    //         parent_id: 41,
    //         name: 'Колпаки',
    //         slug: 'kolpaki',
    //         path: 'avto-moto/shiny-i-diski/kolpaki',
    //         is_leaf: true,
    //         attributes: [],
    //       },
    //     ],
    //   };
    // }
    // =========================================================================
    // THE END MOCK
    // =========================================================================

    const requestPath = `posts/${path}`;

    console.log('[GET CATEGORY] path:', path);
    console.log('[GET CATEGORY] baseURL:', apiWithInterceptors.defaults.baseURL);
    console.log(
      '[GET CATEGORY] full URL:',
      apiWithInterceptors.getUri({
        method: 'GET',
        url: requestPath,
      }),
    );

    const { data } = await apiWithInterceptors.get<CategoryResponse>(`posts/${path}`);
    return data;
  },

  /**
   * Основной поисковой запрос
   * (GET /api/v1/posts/search)
   * @param {SearchPostsRequestBody} body - Объект с фильтрами (q, fil, sort, page, limit)
   * @returns {Promise<SearchPostsResponse>} Объект с количеством и массивом постов
   *@example
   * Обращение в коде
   * const { count, posts } = await catalogApi.getMainSearchData({ q: "колеса", limit: 20 });
   *
   * console.log(`Найдено объявлений: ${count}`);
   *
   * posts.map((post) => {
   *   post.id
   *   post.title
   *   post.price
   *   post.title_image
   *   post.author_name
   * });
   */

  getMainSearchData: async (body: SearchPostsRequestBody): Promise<SearchGetResponse> => {
    // =========================================================================
    // ВРЕМЕННАЯ ЗАГЛУШКА(MOCK) — удалить этот блок, когда бэкенд заработает.
    // =========================================================================
    // const useStub = true;

    // if (useStub) {
    //   // 1. Моки строго по типу SearchGetResponse['posts']
    //   const ALL_MOCK_POSTS: SearchGetResponse['posts'] = [
    //     // === СОЧИ: Точка 1 (Навагинская 7) — 3 товара (проверка Экрана 3Б — список) ===
    //     {
    //       id: 'mock_avto_1',
    //       title: 'Дверь передняя правая Chery Tiggo 7',
    //       price: 15000,
    //       title_image: '/mockImg/1(1).png',
    //       category_id: 40,
    //       author_id: 'user_sochi_1',
    //       author_name: 'АвтоРазбор Сочи',
    //       author_image: '/images/avatar-placeholder.jpg',
    //       attributes: {},
    //       date: '1718234800',
    //       views: 45,
    //       description: 'Оригинальная передняя правая дверь в отличном состоянии.',
    //       address: 'Сочи/ул. Навагинская/7',
    //       coordinates: [39.7231, 43.5855], // [long, lat]
    //     },
    //     {
    //       id: 'mock_avto_1_2',
    //       title: 'Дверь задняя левая Chery Tiggo 7',
    //       price: 13500,
    //       title_image: '/mockImg/1(2).png',
    //       category_id: 40,
    //       author_id: 'user_sochi_1',
    //       author_name: 'АвтоРазбор Сочи',
    //       author_image: '/images/avatar-placeholder.jpg',
    //       attributes: {},
    //       date: '1718239000',
    //       views: 31,
    //       description: 'Задняя левая дверь в сборе со стеклом.',
    //       address: 'Сочи/ул. Навагинская/7',
    //       coordinates: [39.7231, 43.5855], // те же координаты
    //     },
    //     {
    //       id: 'mock_avto_1_3',
    //       title: 'Крыло переднее правое Chery Tiggo 7',
    //       price: 7200,
    //       title_image: '/mockImg/1(3).png',
    //       category_id: 40,
    //       author_id: 'user_sochi_1',
    //       author_name: 'АвтоРазбор Сочи',
    //       author_image: '/images/avatar-placeholder.jpg',
    //       attributes: {},
    //       date: '1718242000',
    //       views: 19,
    //       description: 'Оригинальное крыло без коррозии.',
    //       address: 'Сочи/ул. Навагинская/7',
    //       coordinates: [39.7231, 43.5855], // те же координаты
    //     },

    //     // === СОЧИ: Точка 2 (Транспортная 28) — 1 товар (проверка Экрана 3В — сразу карточка) ===
    //     {
    //       id: 'mock_avto_2',
    //       title: 'Бампер передний',
    //       price: 8500,
    //       title_image: '/mockImg/1(2).png',
    //       category_id: 40,
    //       author_id: 'user_sochi_2',
    //       author_name: 'Дмитрий В.',
    //       author_image: '/images/avatar-placeholder.jpg',
    //       attributes: {},
    //       date: '1718321200',
    //       views: 112,
    //       description: 'Передний бампер, под покраску.',
    //       address: 'Сочи/ул. Транспортная/28',
    //       coordinates: [39.7542, 43.5912], // [long, lat]
    //     },

    //     // === НОВОСИБИРСК: Точка 3 (Станционная 30А) — 2 товара ===
    //     {
    //       id: 'mock_avto_nsk_1',
    //       title: 'Фара передняя левая',
    //       price: 5000,
    //       title_image: '/mockImg/1(1).png',
    //       category_id: 40,
    //       author_id: 'user_nsk_1',
    //       author_name: 'АвтоРазбор НСК',
    //       author_image: '/images/avatar-placeholder.jpg',
    //       attributes: {},
    //       date: '1718400000',
    //       views: 88,
    //       description: 'Оригинальная фара, состояние идеальное.',
    //       address: 'Новосибирск/ул. Станционная/30А',
    //       coordinates: [82.8522, 54.9964], // точные координаты ул. Станционная 30А [long, lat]
    //     },
    //     {
    //       id: 'mock_avto_nsk_2',
    //       title: 'Капот автомобиля',
    //       price: 12000,
    //       title_image: '/mockImg/1(2).png',
    //       category_id: 40,
    //       author_id: 'user_nsk_1',
    //       author_name: 'АвтоРазбор НСК',
    //       author_image: '/images/avatar-placeholder.jpg',
    //       attributes: {},
    //       date: '1718403600',
    //       views: 55,
    //       description: 'Капот в хорошем состоянии, есть небольшие сколы.',
    //       address: 'Новосибирск/ул. Станционная/30А',
    //       coordinates: [82.8522, 54.9964], // те же координаты
    //     },
    //   ];

    //   // 2. Парсинг фильтров и поискового запроса
    //   const filParam = body.fil || '';
    //   let currentPath = '';

    //   if (filParam) {
    //     const segments = filParam.split(';');
    //     const pathSegment = segments.find((seg) => seg.startsWith('category_path='));
    //     if (pathSegment) {
    //       currentPath = pathSegment.split('=')[1] || '';
    //     }
    //   }

    //   const searchQuery = (body.q || '').trim().toLowerCase();
    //   let searchedPosts = ALL_MOCK_POSTS;

    //   if (searchQuery) {
    //     searchedPosts = ALL_MOCK_POSTS.filter((post) => post.title.toLowerCase().includes(searchQuery) || post.description.toLowerCase().includes(searchQuery));
    //   }

    //   // 3. Расчёт категорий для плашек
    //   const categoryMap: Record<number, { name: string; slug: string; count: number }> = {
    //     40: { name: 'Авто-мото', slug: 'avto-moto', count: 0 },
    //   };

    //   searchedPosts.forEach((post) => {
    //     if (categoryMap[post.category_id]) {
    //       categoryMap[post.category_id].count += 1;
    //     }
    //   });

    //   const categoriesObject: SearchGetResponse['categories'] = {};
    //   Object.entries(categoryMap)
    //     .filter(([_, value]) => value.count > 0)
    //     .forEach(([id, value]) => {
    //       categoriesObject[id] = {
    //         id: Number(id),
    //         name: value.name,
    //         slug: value.slug.split('/').pop() || '',
    //         path: value.slug,
    //         count: value.count,
    //       };
    //     });

    //   // 4. Фильтрация по категории и сортировка
    //   let filteredPosts = [...searchedPosts];
    //   if (currentPath === 'avto-moto') {
    //     filteredPosts = filteredPosts.filter((p) => p.category_id === 40);
    //   }

    //   const currentSort = body.sort || 'date:asc';
    //   if (currentSort === 'price:asc') {
    //     filteredPosts.sort((a, b) => Number(a.price) - Number(b.price));
    //   } else if (currentSort === 'price:desc') {
    //     filteredPosts.sort((a, b) => Number(b.price) - Number(a.price));
    //   } else if (currentSort === 'date:asc') {
    //     filteredPosts.sort((a, b) => Number(a.date) - Number(b.date));
    //   }

    //   // 5. Возвращаем полный объект строго по типу SearchGetResponse
    //   return {
    //     count: filteredPosts.length,
    //     categories: categoriesObject,
    //     posts: filteredPosts,
    //   };
    // }
    // =========================================================================
    // THE END MOCK
    // =========================================================================

    // Предохранитель от системных запросов (возвращает пустую структуру по новой спецификации)
    const checkString = JSON.stringify(body);
    if (checkString.includes('favicon') || checkString.includes('.well-known')) {
      console.log('[AXIOS PREVENT] Заблокирован системный запрос к бэкенду:', body);
      return {
        count: 0,
        categories: {},
        posts: [],
      };
    }

    const requestPath = `posts/search`;
    console.log('[SEARCH] Request Body:', body);

    const params = new URLSearchParams();

    if (body.q && body.q.trim() !== '') {
      params.append('q', body.q.trim());
    }

    // Локальные переменные для очистки данных
    let finalCategoryPath = body.category?.path || '';
    let finalFil = body.fil || '';

    //  если в fil по ошибке пришла категория
    if (finalFil.includes('category_path=')) {
      // Вытаскиваем значение категории из строки вида "category_path=avto-moto;other=1" или "category_path=avto-moto"
      const match = finalFil.match(/category_path=([^;&]+)/);
      if (match && match[1]) {
        finalCategoryPath = decodeURIComponent(match[1]);
      }
      // Удаляем category_path из строки fil, чтобы не ломать бэкенд знаком "="
      finalFil = finalFil.replace(/category_path=[^;&]+(;?)/g, '').replace(/^;|;$/, ''); // убираем лишние точки с запятой
    }

    // Добавляем категорию в выделенный параметр category
    if (finalCategoryPath) {
      params.append('category', finalCategoryPath);
    }

    //  Добавляем остальные фильтры в fil, если они остались и не пустые
    if (finalFil && finalFil.trim() !== '') {
      params.append('fil', finalFil);
    }

    // Пагинация
    params.append('page', body.page || '1');
    params.append('limit', String(body.limit || '20'));

    // сортировка
    if (body.sort && body.sort.trim() !== '') {
      params.append('sort', body.sort.trim());
    }

    const queryString = params.toString();
    console.log('[AXIOS SUCCESSFUL URL]:', `${requestPath}?${queryString}`);

    // Передаем параметры, типизированные под обновленный SearchGetResponse
    const { data } = await apiWithInterceptors.get<SearchGetResponse>(`${requestPath}?${queryString}`);

    return data;
  },

  /**
   * Поисковой запрос по ID
   * (POST /api/v1/posts/post/{post_id})
   *
   * @example
   * // Обращение
   * const postDetail = await catalogApi.getIdData({ post_id: "54321" });
   *
   * postDetail.title
   * postDetail.description
   * postDetail.images
   * postDetail.is_favourite
   *
   * Для интерактивной Яндекс.Карты (Разбор гео-координат):
   * postDetail.coordinates)Вернет строку формата POINT(43.1198 131.8869)
   *
   */

  getIdData: async (body: GetPostDetailRequestBody): Promise<PostDetailResponse> => {
    // Предохранитель от системных запросов (возвращает пустой валидный JavaScript-объект)
    if (body.post_id.includes('favicon') || body.post_id.includes('.well-known')) {
      console.log('[AXIOS PREVENT] Заблокирован системный запрос к бэкенду:', body.post_id);
      return {
        post_id: '',
        views: 0,
        price: 0,
        title: '',
        author_id: '',
        author: {
          id: '',
          name: '',
          email: '',
          image: '',
          date_created: '',
          full_name: '',
          telephone: '',
          description: '',
          delivery_description: '',
          address: {
            city: '',
            street: '',
            house: '',
          },
          coordinates: [0, 0],
        },
        attributes: [],
        description: '',
        breadcrumbs: [],
        images: [],
        directory_name: '',
        posted_at: '',
        category_id: 0,
        price_list_name: '',
        title_image: '',
        is_favourite: false,
        address: {
          city: '',
          street: '',
          house: '',
        },
        coordinates: [0, 0],
      };
    }

    // =========================================================================
    // ВРЕМЕННАЯ ЗАГЛУШКА (MOCK) — удалить, когда бэкенд заработает
    // =========================================================================
    // const useStub = true;

    // // Словарь соответствия ID из getMainSearchData -> данные товара и координаты
    // const DETAIL_BY_ID: Record<
    //   string,
    //   {
    //     title: string;
    //     price: number;
    //     description: string;
    //     title_image: string;
    //     author_id: string;
    //     author_name: string;
    //     city: string;
    //     street: string;
    //     house: string;
    //     coordinates: [number, number];
    //   }
    // > = {
    //   mock_avto_1: {
    //     title: 'Дверь передняя правая Chery Tiggo 7',
    //     price: 15000,
    //     description: 'Оригинальная передняя правая дверь в отличном состоянии.',
    //     title_image: '/mockImg/1(1).png',
    //     author_id: 'user_sochi_1',
    //     author_name: 'АвтоРазбор Сочи',
    //     city: 'Сочи',
    //     street: 'ул. Навагинская',
    //     house: '7',
    //     coordinates: [39.7231, 43.5855],
    //   },
    //   mock_avto_1_2: {
    //     title: 'Дверь задняя левая Chery Tiggo 7',
    //     price: 13500,
    //     description: 'Задняя левая дверь в сборе со стеклом.',
    //     title_image: '/mockImg/1(2).png',
    //     author_id: 'user_sochi_1',
    //     author_name: 'АвтоРазбор Сочи',
    //     city: 'Сочи',
    //     street: 'ул. Навагинская',
    //     house: '7',
    //     coordinates: [39.7231, 43.5855],
    //   },
    //   mock_avto_1_3: {
    //     title: 'Крыло переднее правое Chery Tiggo 7',
    //     price: 7200,
    //     description: 'Оригинальное крыло без коррозии.',
    //     title_image: '/mockImg/1(3).png',
    //     author_id: 'user_sochi_1',
    //     author_name: 'АвтоРазбор Сочи',
    //     city: 'Сочи',
    //     street: 'ул. Навагинская',
    //     house: '7',
    //     coordinates: [39.7231, 43.5855],
    //   },
    //   mock_avto_2: {
    //     title: 'Бампер передний',
    //     price: 8500,
    //     description: 'Передний бампер, под покраску.',
    //     title_image: '/mockImg/1(2).png',
    //     author_id: 'user_sochi_2',
    //     author_name: 'Дмитрий В.',
    //     city: 'Сочи',
    //     street: 'ул. Транспортная',
    //     house: '28',
    //     coordinates: [39.7542, 43.5912],
    //   },
    //   mock_avto_nsk_1: {
    //     title: 'Фара передняя левая',
    //     price: 5000,
    //     description: 'Оригинальная фара, состояние идеальное.',
    //     title_image: '/mockImg/1(1).png',
    //     author_id: 'user_nsk_1',
    //     author_name: 'АвтоРазбор НСК',
    //     city: 'Новосибирск',
    //     street: 'ул. Станционная',
    //     house: '30А',
    //     coordinates: [82.8522, 54.9964], // точные координаты ул. Станционная, 30А (Новосибирск)
    //   },
    //   mock_avto_nsk_2: {
    //     title: 'Капот автомобиля',
    //     price: 12000,
    //     description: 'Капот в хорошем состоянии, есть небольшие сколы.',
    //     title_image: '/mockImg/1(2).png',
    //     author_id: 'user_nsk_1',
    //     author_name: 'АвтоРазбор НСК',
    //     city: 'Новосибирск',
    //     street: 'ул. Станционная',
    //     house: '30А',
    //     coordinates: [82.8522, 54.9964], // точные координаты ул. Станционная, 30А (Новосибирск)
    //   },
    // };

    // // Если передан неизвестный ID (например, при прямом заходе на /product/123) — по умолчанию отдаём Новосибирск
    // const matched = DETAIL_BY_ID[body.post_id] ?? (body.post_id.includes('sochi') ? DETAIL_BY_ID.mock_avto_1 : DETAIL_BY_ID.mock_avto_nsk_1);

    // const mockPostDetail: PostDetailResponse = {
    //   post_id: body.post_id,
    //   views: 125,
    //   price: matched.price,
    //   title: matched.title,
    //   author_id: matched.author_id,
    //   author: {
    //     id: matched.author_id,
    //     name: matched.author_name,
    //     email: 'test@example.com',
    //     image: '/images/avatar-placeholder.jpg',
    //     date_created: '2024-01-15T10:30:00Z',
    //     full_name: 'Иванов Иван Иванович',
    //     telephone: '+79991234567',
    //     description: 'Официальный разбор автомобилей',
    //     delivery_description: 'Доставка по городу и области',
    //     address: {
    //       city: matched.city,
    //       street: matched.street,
    //       house: matched.house,
    //     },
    //     coordinates: matched.coordinates,
    //   },
    //   attributes: [
    //     { key: 'Состояние', value: 'Б/у' },
    //     { key: 'Производитель', value: 'Оригинал' },
    //     { key: 'Цвет', value: 'Серебристый' },
    //   ],
    //   description: matched.description,
    //   breadcrumbs: [
    //     { id: 1, name: 'Авто-мото', slug: 'avto-moto' },
    //     { id: 2, name: 'Запчасти', slug: 'zapchasti' },
    //     { id: 3, name: 'Кузовные детали', slug: 'kuzovnye-detali' },
    //   ],
    //   images: [matched.title_image, '/mockImg/1(2).png', '/mockImg/1(3).png'],
    //   directory_name: 'mock-directory',
    //   posted_at: '2026-10-27T09:31:35.809029+00:00',
    //   category_id: 40,
    //   price_list_name: 'Основной прайс',
    //   title_image: matched.title_image,
    //   is_favourite: false,
    //   address: {
    //     city: matched.city,
    //     street: matched.street,
    //     house: matched.house,
    //   },
    //   coordinates: matched.coordinates,
    // };

    // return mockPostDetail;

    // =========================================================================
    // THE END MOCK
    // =========================================================================

    const requestPath = `/posts/post/${body.post_id}`;

    console.log('[GET DETAIL] ID:', body.post_id);
    console.log('[GET DETAIL] baseURL:', apiWithInterceptors.defaults.baseURL);
    console.log(
      '[GET DETAIL] full URL:',
      apiWithInterceptors.getUri({
        method: 'GET',
        url: requestPath,
      }),
    );
    const { data } = await apiWithInterceptors.get<PostDetailResponse>(requestPath);

    return data;
  },

  /**
   * Удаление товара по его ID
   */

  // deleteIdData: {

  // }

  // =======================================================

  /**
   * получаем категории для главного каталога
   * заголовки и ссылки первого уровня
   * @param path - эндпоинт '/posts/'
   * На данный момент каталог захардкоден
   * Запрос оставляю
   */

  getMainCatalog: async (): Promise<BackendCategory[]> => {
    const { data } = await apiWithInterceptors.get<MainCatalog>('posts/');
    return data.categories;
  },
};
