/**
 * Типы для сервисных запросов пользователей
 */

export type UserAddress = {
  city: string;
  street: string;
  house: string;
};
/**
 * Ответ на GET /api/v1/users/get-user
 * вариант 1
 * Типа заропса не будет. проброс куки заголовка
 */

export type IndividualUserType = {
  id: string;
  username: string;
  email: string;
  image: string | null;
  date_created: string;
  full_name: string | null;
  favourites: string;
};

/**
 * Тип
 * Ответа на GET /api/v1/users/get-user
 * вариант 2
 * Типа заропса не будет. проброс куки заголовка
 */

export type ProviderUserType = {
  id: string;
  name: string;
  email: string;
  image: string | null;
  date_created: string;
  full_name: string | null;
  telephone: string | null;
  description: string | null;
  delivery_description: string | null;
  address: UserAddress | null;
  coordinates: [number, number] | null;
  favourites: string;
};

/**
 * Тип
 * Ответа на GET /api/v1/users/get-user
 * общий. указывает что пользователь итого
 * получит либо 1, либо 2 вариант
 * Типа заропса не будет. проброс куки заголовка
 */

export type GetUserResponse = IndividualUserType | ProviderUserType;

/**
 * Тип
 * Запроса на GET /api/v1/users/producers/{uid}
 * (получение публичн данных юр лица)
 */

export type PublicProducerRequest = {
  uid: string;
};

/**
 * Тип
 * Ответа на GET /api/v1/users/producers/{uid}
 * (получение публичн данных юр лица)
 */

export type PublicProducerResponse = {
  id: string;
  name: string;
  email: string;
  image: string | null;
  date_created: string;
  full_name: string | null;
  telephone: string | null;
  description: string | null;
  delivery_description: string | null;
  address: UserAddress | null;
  coordinates: [number, number] | null;
  posts: string;
};

/**
 * Тип
 * Запроса на изменение данных профиля
 * POST /api/v1/users/change-userdata
 * Запрещены бэкендом (404 MISS_PARAMETER): id, image, email, date_created, coordinates
 */

export type ChangeUserDataRequest = Partial<{
  username: string;
  name: string;
  full_name: string;
  telephone: string;
  description: string;
  delivery_description: string;
  address: string | UserAddress;
}>;

/**
 * Тип
 * Ответа на изменение данных профиля
 * POST /api/v1/users/change-userdata
 * Запрещены бэкендом (404 MISS_PARAMETER): id, image, email, date_created, coordinates
 */

export type ChangeUserDataResponse = null;

/**
 * Тип
 * Запроса на изменение данных профиля
 * POST /api/v1/users/change-avatar
 */
export type ChangeAvatarRequest = {
  avatar: File;
};

/**
 * Тип
 * Запроса на изменение данных профиля
 * POST /api/v1/users/change-avatar
 */

export type ChangeAvatarResponse = null;

/**
 * Тип
 * Запроса на изменение данных профиля
 * POST /api/v1/users/support-request
 */

export type SupportRequest = {
  data: string;
};

/**
 * Тип
 * Ответа на изменение данных профиля
 * POST /api/v1/users/support-request
 */

export type SupportResponse = null;
