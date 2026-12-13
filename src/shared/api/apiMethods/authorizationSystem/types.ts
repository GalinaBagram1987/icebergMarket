//=========================
/**
 * Типы системы авторизации
 * базовые url-адреса
 * /api/v1/
 * /api/v1/users/
 */
//=========================

/**
 * Тип для запроса регистрации
 * POST /api/v1/registration
 */

export type RegistrationType = {
  username: string;
  role: 1 | 2; // 1 для физлица, 2 для юрлица
  password: string;
  email: string;
  telephone?: string; // Опционально (только для юрлиц)
};

/**
 * Тип для запроса подтверждения email
 * POST /api/v1/user-confirm
 */

export type UserConfirmType = {
  token: string;
};

/**
 * Тип авторизации пользователя
 * POST /api/v1/login
 */

export type AuthorizationType = {
  email: string;
  password: string;
};

/**
 * Тип обновления токена
 * POST /api/v1/refresh
 */

export type UpdateTokenType = {
  token: string;
};

/**
 * Запроса данных пользователя
 *  POST /api/v1/users/get-user
 * не требует параметров.
 * Тип ответа по запросу данных пользователя
 */

export type GetUserType = {
  id: string;
  name: string;
  email: string;
  image: string;
  date_created: string;
  full_name: string;
  telephone: string;
  description: string;
  delivery_description: string;
  favourites: string[];
};
