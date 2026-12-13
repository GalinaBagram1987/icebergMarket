import { apiWithInterceptors } from '../../configApi';
import axios from 'axios';
import type { RegistrationRequestType, RegistrationResponseType, LoginType, ConfirmEmailRequest, ConfirmEmailResponse } from './types';
import type { UpdateTokenType, GetUserType, FastApiValidationError, FastApiErrorResponse } from './types';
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
      const response = await apiWithInterceptors.post<RegistrationResponseType>(`registration`, data);
      return response.data;
    } catch (error) {
      throw parseApiError(error, 'Ошибка регистрации');
    }
  },
  /**
   * Подтверждение email по токену из письма
   * POST /api/v1/user-confirm
   */
  confirmEmailrequest: async (data: )
};
