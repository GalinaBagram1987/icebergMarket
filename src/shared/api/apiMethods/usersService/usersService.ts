import { authFetch } from '../../authFetch';
import { parseApiError } from '../authorizationSystem/types';

import type { GetUserResponse, PublicProducerRequest, PublicProducerResponse, ChangeUserDataRequest, ChangeUserDataResponse, ChangeAvatarRequest, SupportRequest } from './types';

export const userServices = {
  // запрос для получения данных пользователя
  // GET /api/v1/users/get-user
  // Типа заропса не будет. проброс куки заголовка
  getUserRequest: async (): Promise<GetUserResponse> => {
    const response = await authFetch('/api/v1/users/get-user', {
      method: 'GET',
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      throw parseApiError(errorData, 'Не удалось загрузить профиль');
    }

    return await response.json();
  },

  //  запрос получения данных юр лица
  // GET /api/v1/users/producers/{uid}

  legalUserDataRequest: async ({ uid }: PublicProducerRequest): Promise<PublicProducerResponse> => {
    const response = await authFetch('/api/v1/users/producers/${encodeURIComponent(uid)}', {
      method: 'GET',
      credentials: 'include',
      signal: AbortSignal.timeout(30000),
    });
    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      throw parseApiError(errorData, 'Не удалось загрузить профиль');
    }

    return await response.json();
  },

  // Запрос на изменение данных профиля
  // POST /api/v1/users/change-userdata

  changeUserDataRequest: async (data: ChangeUserDataRequest): Promise<ChangeUserDataResponse> => {
    const response = await authFetch('/api/v1/users/change-userdata', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      throw parseApiError(errorData, 'Не удалось сохранить данные профиля');
    }

    return null;
  },
  // Запрос на смену аватара
  // POST /api/v1/users/change-avatar

  angeAvatarRequest: async ({ avatar }: ChangeAvatarRequest): Promise<null> => {
    const formData = new FormData();
    formData.append('avatar', avatar);

    const response = await authFetch('/api/v1/users/change-avatar', {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      throw parseApiError(errorData, 'Не удалось обновить аватар');
    }

    return null;
  },

  // Запрос в поддержку
  // POST /api/v1/users/support-request

  supportRequest: async ({ data }: SupportRequest): Promise<null> => {
    const formBody = new URLSearchParams();
    formBody.append('data', data);

    const response = await authFetch('/api/v1/users/support-request', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: formBody.toString(),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      throw parseApiError(errorData, 'Не удалось отправить обращение в поддержку');
    }

    return null;
  },
};
