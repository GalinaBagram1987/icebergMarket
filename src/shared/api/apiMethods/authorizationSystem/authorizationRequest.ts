import type { RegistrationRequestType, RegistrationResponseType, LoginType, ConfirmEmailRequest, ConfirmEmailResponse, LogoutResponse, GetUserType } from './types';
import type { ForgotPasswordRequest, ChangePasswordRequest, ChangeEmailRequest, ActionStatusResponse } from './types';
import { parseApiError } from './types';

export const authorizationApi = {
  /**
   * Запрос регистрации нового пользователя
   * POST /api/v1/registration
   */
  registrationRequest: async (data: RegistrationRequestType): Promise<RegistrationResponseType> => {
    // =========== Мок
    await new Promise((resolve) => setTimeout(resolve, 600)); // Имитация задержки сети для проверки лоадера/блокировки формы
    return {
      message: 'Пожалуйста подтвердите вашу электронную почту, перейдя по отправленной ссылке',
    };

    // =========== Реальный код
    // const formBody = new URLSearchParams();
    // formBody.append('username', data.username);
    // formBody.append('password', data.password);
    // formBody.append('email', data.email);
    // formBody.append('role', String(data.role));
    // if (data.telephone) {
    //   formBody.append('telephone', data.telephone);
    // }

    // const response = await fetch('/api/v1/registration', {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/x-www-form-urlencoded',
    //   },
    //   body: formBody.toString(),
    //   credentials: 'include',
    //   signal: AbortSignal.timeout(30000),
    // });
    // if (!response.ok) {
    //   const errorData = await response.json().catch(() => null);
    //   throw parseApiError(errorData, 'Ошибка регистрации');
    // }
    // return await response.json().catch(() => ({}));
  },

  /**
   * Авторизация пользователя
   * POST /api/v1/login
   */
  loginRequest: async (data: LoginType): Promise<null> => {
    const formBody = new URLSearchParams();
    formBody.append('email', data.email);
    formBody.append('password', data.password);

    const response = await fetch('/api/v1/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: formBody.toString(),
      credentials: 'include',
      signal: AbortSignal.timeout(30000),
    });
    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      throw parseApiError(errorData, 'Ошибка авторизации');
    }
    return null;
  },

  /**
   * Подтверждение email по токену из письма
   * POST /api/v1/user-confirm?token=<JWT>
   */
  confirmEmailRequest: async (data: ConfirmEmailRequest): Promise<ConfirmEmailResponse> => {
    // const query = new URLSearchParams({ token: data.token }).toString();

    // const isServer = typeof window === 'undefined';

    // const baseUrl = isServer ? process.env.API_ORIGIN || 'https://testback.ru' : '';
    // const apiToken = isServer ? process.env.API_TOKEN : undefined;

    // const response = await fetch(`${baseUrl}/api/v1/user-confirm?${query}`, {
    //   method: 'POST',
    //   headers: {
    //     ...(apiToken && { 'X-API-Token': apiToken }),
    //   },
    //   ...(!isServer && { credentials: 'include' }),
    //   ...(isServer && { cache: 'no-store' }),
    //   signal: AbortSignal.timeout(30000),
    // });
    // if (!response.ok) {
    //   const errorData = await response.json().catch(() => null);
    //   throw parseApiError(errorData, 'Ошибка подтверждения почты');
    // }
    return null;
  },

  /**
   * Обновление токена
   * POST /api/v1/refresh
   */
  refreshTokenRequest: async (): Promise<null> => {
    const response = await fetch('/api/v1/refresh', {
      method: 'POST',
      credentials: 'include',
      signal: AbortSignal.timeout(30000),
    });
    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      throw parseApiError(errorData, 'Сессия истекла, войдите снова');
    }
    return null;
  },

  /**
   * Выход из аккаунта
   * POST /api/v1/logout
   */
  LogoutRequest: async (): Promise<LogoutResponse> => {
    const response = await fetch('/api/v1/logout', {
      method: 'POST',
      credentials: 'include',
      signal: AbortSignal.timeout(30000),
    });
    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      throw parseApiError(errorData, 'Ошибка при выходе из аккаунта');
    }
    return null;
  },

  /**
   * Получение данных текущего пользователя
   * POST /api/v1/users/get-user
   */
  getUserDataRequest: async (): Promise<GetUserType> => {
    const response = await fetch('/api/v1/users/get-user', {
      method: 'POST',
      credentials: 'include',
      signal: AbortSignal.timeout(30000),
    });
    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      throw parseApiError(errorData, 'Не удалось загрузить данные пользователя');
    }
    return await response.json();
  },

  /**
   * Запрос на восстановление пароля
   * POST /api/v1/forgot-password
   */
  forgotPasswordRequest: async (data: ForgotPasswordRequest): Promise<null> => {
    const formBody = new URLSearchParams();
    formBody.append('email', data.email);

    const response = await fetch('/api/v1/forgot-password', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: formBody.toString(),
      credentials: 'include',
      signal: AbortSignal.timeout(30000),
    });

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error('Пользователь с такой почтой не найден');
      }
      const errorData = await response.json().catch(() => null);
      throw parseApiError(errorData, 'Ошибка при отправке письма для сброса пароля');
    }

    return null;
  },

  /**
   * Смена пароля (для авторизованного пользователя или по ?r_token=...)
   * POST /api/v1/change-password
   */
  changePasswordRequest: async (data: ChangePasswordRequest): Promise<null> => {
    const formBody = new URLSearchParams();
    formBody.append('new_password', data.new_password);

    const query = data.r_token ? `?${new URLSearchParams({ r_token: data.r_token }).toString()}` : '';

    const response = await fetch(`/api/v1/change-password${query}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: formBody.toString(),
      credentials: 'include',
      signal: AbortSignal.timeout(30000),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      throw parseApiError(errorData, 'Ошибка при смене пароля');
    }

    // При успехе приходит 204 No Content; при ошибке валидации — 200 OK с status: "False"
    if (response.status === 200) {
      const result: ActionStatusResponse | null = await response.json().catch(() => null);
      if (result?.status === 'False') {
        throw parseApiError({ detail: result.message }, 'Некорректный пароль');
      }
    }

    return null;
  },

  /**
   * Смена email
   * POST /api/v1/change-email
   */
  changeEmailRequest: async (data: ChangeEmailRequest): Promise<null> => {
    const formBody = new URLSearchParams();
    formBody.append('new_email', data.new_email);

    const response = await fetch('/api/v1/change-email', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: formBody.toString(),
      credentials: 'include',
      signal: AbortSignal.timeout(30000),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      throw parseApiError(errorData, 'Ошибка при смене почты');
    }

    // При успехе приходит 204 No Content; при невалидном email — 200 OK с status: "False"
    if (response.status === 200) {
      const result: ActionStatusResponse | null = await response.json().catch(() => null);
      if (result?.status === 'False') {
        throw parseApiError({ detail: result.message }, 'Некорректный адрес электронной почты');
      }
    }

    return null;
  },

  /**
   * Удаление аккаунта
   * DELETE /api/v1/delete-user
   */
  deleteUserRequest: async (): Promise<ActionStatusResponse> => {
    const response = await fetch('/api/v1/delete-user', {
      method: 'DELETE',
      credentials: 'include',
      signal: AbortSignal.timeout(30000),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      throw parseApiError(errorData, 'Не удалось удалить аккаунт');
    }

    return await response.json();
  },
};
