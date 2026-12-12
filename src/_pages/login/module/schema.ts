import { z } from 'zod';

export const loginSchema = z.object({
  login: z.string().trim().min(1, 'Введите email').email('Неверный формат email (должен содержать @)'),
  password: z
    .string()
    .trim()
    .min(6, 'Пароль должен быть не менее 6 символов')
    .regex(/[A-ZА-ЯЁ]/, 'Пароль должен содержать заглавную букву')
    .regex(/[-_]/, 'Пароль должен содержать символ - или _'),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
