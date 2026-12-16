import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().trim().min(1, 'Введите email').email('Неверный формат email (должен содержать @)'),
  password: z.string().trim().min(1, 'Введите пароль'),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
