import axios from 'axios';
import { setupInterceptors } from '../interceptors';

const isServer = typeof window === 'undefined';

/**
 * Базовый экземпляр Axios для выполнения HTTP-запросов к API.
 *
 * Настройки:
 * - базовый URL определяется переменной окружения;
 * - максимальное время ожидания ответа — 10 секунд;
 * - данные отправляются в формате JSON.
 */

export const axiosInstance = axios.create({
  baseURL: isServer ? `${process.env.API_ORIGIN || 'https://testback.ru'}/api/v1/` : '/api/v1/',
  withCredentials: true,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
    ...(process.env.API_TOKEN && { 'X-API-Token': process.env.API_TOKEN }),
  },
});

/**
 * Настроенный API-клиент с подключёнными интерцепторами.
 */

export const apiWithInterceptors = setupInterceptors(axiosInstance);
