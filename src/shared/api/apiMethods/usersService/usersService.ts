import { authFetch } from '../../authFetch';
import { parseApiError } from '../authorizationSystem/types';

import type { GetUserResponse, PublicProducerRequest, PublicProducerResponse, ChangeUserDataRequest, ChangeUserDataResponse, ChangeAvatarRequest, SupportRequest } from './types';

/**
 * Отдельно выносим обработку ошибок
 */

export const errorHandler = async (response: Response, fallbackMessage: string): Promise<void> => {
  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    throw parseApiError(errorData, fallbackMessage);
  }
};

/**
 * Запросы к страницам пользовательских сервисов
 */

export const userServices = {
  // запрос для получения данных пользователя
  // GET /api/v1/users/get-user
  // Типа заропса не будет. проброс куки заголовка
  getUserRequest: async (): Promise<GetUserResponse> => {
    const response = await authFetch('/api/v1/users/get-user', {
      method: 'GET',
    });
    await errorHandler(response, 'Не удалось загрузить профиль');
    return await response.json();
  },

  //  запрос получения данных юр лица
  // GET /api/v1/users/producers/{uid}

  legalUserDataRequest: async ({ uid }: PublicProducerRequest): Promise<PublicProducerResponse> => {
    const response = await fetch(`/api/v1/users/producers/${encodeURIComponent(uid)}`, {
      method: 'GET',
      credentials: 'include',
      signal: AbortSignal.timeout(30000),
    });

    await errorHandler(response, 'Не удалось загрузить профиль');

    return await response.json();
  },

  // Запрос на изменение данных профиля
  // POST /api/v1/users/change-userdata

  changeUserDataRequest: async (data: ChangeUserDataRequest): Promise<ChangeUserDataResponse> => {
    const response = await authFetch(`/api/v1/users/change-userdata`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    await errorHandler(response, 'Не удалось сохранить данные профиля');

    return null;
  },
  // Запрос на смену аватара
  // POST /api/v1/users/change-avatar

  changeAvatarRequest: async ({ avatar }: ChangeAvatarRequest): Promise<null> => {
    const formData = new FormData();
    formData.append('avatar', avatar);

    const response = await authFetch('/api/v1/users/change-avatar', {
      method: 'POST',
      body: formData,
    });

    await errorHandler(response, 'Не удалось обновить аватар');

    return null;
  },

  // Запрос в поддержку
  // POST /api/v1/users/support-request

  supportRequest: async ({ data }: SupportRequest): Promise<null> => {
    const formData = new FormData();
    formData.append('data', data);

    const response = await authFetch('/api/v1/users/support-request', {
      method: 'POST',
      body: formData,
    });

    await errorHandler(response, 'Не удалось отправить обращение в поддержку');

    return null;
  },
};
