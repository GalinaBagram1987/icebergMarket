import { email, z } from 'zod';

export const loginSchema = z.object({
  email: z.string().trim().min(1, 'Введите email').email('Неверный формат email (должен содержать @)'),
  password: z
    .string()
    .trim()
    .min(5, 'Пароль должен быть не менее 5 символов')
    .regex(/^[a-zA-Z0-9_-]+$/, 'Пароль должен содержать цифры, заглавные буквы и спецсимволы'),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
