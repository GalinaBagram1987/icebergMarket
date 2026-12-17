import { apiWithInterceptors } from '../../configApi';
import type { RegistrationRequestType, RegistrationResponseType, LoginType, ConfirmEmailRequest, ConfirmEmailResponse } from './types';
import type { LogoutResponse, UpdateTokenType, GetUserType } from './types';
import { parseApiError } from './types';

/**
 * Объект в котором написаны все функции запросов к бэкенду
 * для системы авторизации и работы с пользователем
 * базовые url-адреса
 * /api/v1/
 * /api/v1/users/
 */

export const authorizationApi = {
  /**
   * Запрос регитсрации нового пользователя
   * POST /api/v1/registration
   */

  registrationRequest: async (data: RegistrationRequestType) => {
    try {
      const response = await apiWithInterceptors.post<RegistrationResponseType>('/registration', data);
      return response.data;
    } catch (error) {
      throw parseApiError(error, 'Ошибка регистрации');
    }
  },
  /**
   * Подтверждение email по токену из письма
   * POST /api/v1/user-confirm
   */
  confirmEmailRequest: async (data: ConfirmEmailRequest): Promise<ConfirmEmailResponse> => {
    try {
      const response = await apiWithInterceptors.post('/user-confirm', data);
      return response.data;
    } catch (error) {
      throw parseApiError(error, 'Ошибка подтверждения регистрации');
    }
  },

  /**
   * Авторизация пользователя
   * POST /api/v1/login
   */

  loginRequest: async (data: LoginType): Promise<null> => {
    try {
      const response = await apiWithInterceptors.post('/login', data);
      return response.data;
    } catch (error) {
      throw parseApiError(error, 'Ошибка входа');
    }
  },
  /**
   * Обновление токена
   * POST /api/v1/refresh
   */

  refreshTokenRequest: async (data: UpdateTokenType): Promise<null> => {
    try {
      const response = await apiWithInterceptors.post('/refresh', data);
      return response.data;
    } catch (error) {
      throw parseApiError(error, 'Ошибка входа');
    }
  },

  /**
   * Выход из аккаунта
   */

  LogoutRequest: async (): Promise<LogoutResponse> => {
    try {
      const response = await apiWithInterceptors.post<LogoutResponse>('/logout', null);
      return response.data;
    } catch (error) {
      throw parseApiError(error, 'Ошибка при выходе из аккаунта');
    }
  },
  /**
   * Получение данных текущего пользователя
   * POST /api/v1/users/get-user
   */

  getUserDataRequest: async (): Promise<GetUserType> => {
    try {
      const response = await apiWithInterceptors.post<GetUserType>('/users/get-user', null);
      return response.data;
    } catch (error) {
      throw parseApiError(error, 'Ошибка получения данных пользователя');
    }
  },
};
