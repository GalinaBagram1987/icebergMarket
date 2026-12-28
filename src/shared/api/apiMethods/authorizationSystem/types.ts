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
  details?: string | FastApiValidationError[];
};

export type ForgotPasswordRequest = {
  email: string;
};

export type ChangePasswordRequest = {
  new_password: string;
  r_token?: string; // Опционально: передаётся при сбросе по ссылке из письма
};

export type ChangeEmailRequest = {
  new_email: string;
};

// Ответ для эндпоинтов, которые при ошибке валидации возвращают 200 OK с status: "False"
export type ActionStatusResponse = {
  status: 'True' | 'False';
  message?: string;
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
  MAX_LEN_64: 'Пароль не должен превышать 64 символа',
  'User not found!': 'Пользователь с такой почтой не найден',
};

export const parseApiError = (error: unknown, fallbackMessage = 'Произошла ошибка'): Error => {
  let data: FastApiErrorResponse | undefined;

  if (axios.isAxiosError<FastApiErrorResponse>(error)) {
    data = error.response?.data;
  } else if (error && typeof error === 'object' && ('detail' in error || 'details' in error)) {
    // Сюда попадает JSON, который вернул fetch (await res.json())
    data = error as FastApiErrorResponse;
  } else if (error instanceof Error) {
    return error;
  }

  const rawData = data?.detail || data?.details;

  // Ошибки 400 и 401 (приходит строка или технический код)
  if (typeof rawData === 'string') {
    return new Error(ERROR_MESSAGES[rawData] || rawData);
  }

  // Ошибки валидации 422 (приходит массив объектов от Pydantic)
  if (Array.isArray(rawData) && rawData[0]?.msg) {
    return new Error(rawData[0].msg);
  }

  return new Error(fallbackMessage);
};
