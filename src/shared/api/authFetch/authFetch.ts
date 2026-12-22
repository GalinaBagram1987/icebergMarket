/**
 * Обёртка над fetch для защищённых запросов:
 * 1. Отправляет запрос с HttpOnly-куками (credentials: 'include').
 * 2. При ответе 401 один раз обновляет пару токенов через POST /api/v1/refresh
 *    (общий refreshPromise защищает от параллельных запросов при ротации).
 * 3. Повторяет исходный запрос со свежими куками.
 */

let refreshPromise: Promise<void> | null = null;

const runRefresh = async (): Promise<void> => {
  const response = await fetch('/api/v1/refresh', {
    method: 'POST',
    credentials: 'include',
    signal: AbortSignal.timeout(30000),
  });

  if (!response.ok) {
    throw new Error('Refresh failed');
  }
};

export const authFetch = async (input: RequestInfo | URL, init: RequestInit = {}): Promise<Response> => {
  const makeRequest = () =>
    fetch(input, {
      ...init,
      credentials: 'include',
      signal: init.signal ?? AbortSignal.timeout(30000),
    });

  const response = await makeRequest();

  const url = typeof input === 'string' ? input : input instanceof URL ? input.pathname : input.url;

  if (response.status !== 401 || url.includes('/api/v1/refresh')) {
    return response;
  }

  if (!refreshPromise) {
    refreshPromise = runRefresh().finally(() => {
      refreshPromise = null;
    });
  }

  try {
    await refreshPromise;
  } catch {
    return response;
  }

  return makeRequest();
};
