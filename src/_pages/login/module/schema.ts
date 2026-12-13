import { z } from 'zod';

export const loginSchema = z.object({
  login: z.string().trim().min(1, 'Введите email').email('Неверный формат email (должен содержать @)'),
  password: z.string().trim().min(5, 'Пароль должен быть не менее 6 символов').regex(/[0-9]/, 'Пароль должен содержать цифры'),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
