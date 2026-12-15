import { z } from 'zod';

export const registrationSchema = z
  .object({
    orgName: z.string().trim().min(3, 'Минимум 3 символа').max(20, 'Максимум 20 символов'),

    login: z
      .string()
      .trim()
      .min(3, 'Минимум 3 символа')
      .max(20, 'Максимум 20 символов')
      .regex(/^[a-zA-Z0-9_-]+$/, 'Допустимы только латинские буквы, цифры, дефис и нижнее подчёркивание'),

    password: z
      .string()
      .min(5, 'Пароль должен быть не менее 5 символов')
      .regex(/^(?=.*[a-zA-Z])(?=.*\d)(?=.*[^a-zA-Z0-9]).+$/, 'Пароль должен содержать латинские буквы, цифры и спецсимволы'),

    passwordTwo: z.string().min(1, 'Повторите пароль'),

    email: z.string().trim().min(1, 'Введите email').email('Неверный формат email (должен содержать @)'),

    phone: z
      .string()
      .trim()
      .min(1, 'Введите номер телефона')
      .regex(/^(\+7|8)\d{10}$/, 'Введите российский номер в формате +79991234567'),

    agreement: z.boolean().refine((val) => val === true, {
      message: 'Необходимо принять условия соглашения',
    }),
  })
  // Проверка совпадения двух паролей
  .refine((data) => data.password === data.passwordTwo, {
    message: 'Пароли не совпадают',
    path: ['passwordTwo'], // ошибка привяжется именно к полю второго пароля
  });

export type RegistrationFormValues = z.infer<typeof registrationSchema>;
