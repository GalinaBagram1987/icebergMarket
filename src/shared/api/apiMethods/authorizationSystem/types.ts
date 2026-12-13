import axios from 'axios';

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

export type RegistrationRequestType = {
  username: string;
  role: 1 | 2; // 1 для физлица, 2 для юрлица
  password: string;
  email: string;
  telephone?: string; // Опционально (только для юрлиц)
};

/**
 * Тип ответа при регистрации данных
 */

export type RegistrationResponseType = {
  message?: string;
  detail?: string;
};

/**
 * Тип запроса для подтвержения по email
 */

export type ConfirmEmailRequest = {
  token: string;
};

/**
 * Тип успешного ответа для подтверждения по email
 */

export type ConfirmEmailResponse = null;

/**
 * Тип авторизации пользователя
 * POST /api/v1/login
 */

export type LoginType = {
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
 * Типы для выхода из аккуунта
 * POST /api/v1/logout
 */

export type LogoutResponse = null;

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
  image: string | null;
  date_created: string;
  full_name: string | null;
  telephone: string | null;
  description: string | null;
  delivery_description: string | null;
  favourites: string[];
};

/**
 * Типы ошибок сервера
 */

export type FastApiValidationError = {
  type: string;
  loc: (string | number)[];
  msg: string;
};

export type FastApiErrorResponse = {
  detail?: string | FastApiValidationError[];
};

// Словарь для технических кодов от бэкенда
const ERROR_MESSAGES: Record<string, string> = {
  WEAK_PASSWORD: 'Пароль слишком ненадёжный',
  USER_EXIST: 'Пользователь с такой почтой уже зарегистрирован',
  INVALID_EMAIL: 'Указана некорректная электронная почта',
  'Incorrect username or password!': 'Неверная почта или пароль',
  'No phone number provided!': 'Для регистрации юрлица необходимо указать телефон',
  'Incorrect phone number!': 'Некорректный формат номера телефона',
  // коды из logout и get-user:
  NO_UID: 'Вы не авторизованы',
  NO_SUCH_USER: 'Пользователь не найден или не авторизован',
  'Token has expired!': 'Сессия истекла, обновите страницу или войдите снова',
  'Invalid signature!': 'Ошибка авторизации, войдите в аккаунт заново',
};

export const parseApiError = (error: unknown, fallbackMessage = 'Произошла ошибка'): Error => {
  if (axios.isAxiosError<FastApiErrorResponse>(error)) {
    const detail = error.response?.data?.detail;

    // Ошибки 400 и 401 (приходит строка или технический код)
    if (typeof detail === 'string') {
      return new Error(ERROR_MESSAGES[detail] || detail);
    }

    // Ошибки валидации 422 (приходит массив объектов от Pydantic)
    if (Array.isArray(detail) && detail[0]?.msg) {
      return new Error(detail[0].msg);
    }
  }

  return new Error(fallbackMessage);
};
