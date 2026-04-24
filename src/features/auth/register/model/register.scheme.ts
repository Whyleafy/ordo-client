import z from "zod";

export const registerSchema = z.object({
  first_name: z
    .string()
    .trim()
    .nonempty({ error: "Обязательное поле" })
    .regex(/^[A-Za-zА-Яа-яЁё]+$/, "Разрешены только буквы")
    .min(2, { error: "Минимум 2 символа" })
    .max(255, { error: "Максимум 255 символов" }),
  last_name: z
    .string()
    .trim()
    .nonempty({ error: "Обязательное поле" })
    .regex(/^[A-Za-zА-Яа-яЁё]+$/, "Разрешены только буквы")
    .min(2, { error: "Минимум 2 символа" })
    .max(255, { error: "Максимум 255 символов" }),
  email: z
    .string()
    .trim()
    .nonempty({ error: "Обязательное поле" })
    .email({ error: "Некорректный email адрес" })
    .max(255, { error: "Максимум 255 символов" }),
  password: z
    .string()
    .nonempty({ error: "Обязательное поле" })
    .min(8, { error: "Пароль должен содержать минимум 8 символов" })
    .regex(/^(?!\d+$).+$/, "Пароль слишком простой"),
});

export type RegisterSchema = z.infer<typeof registerSchema>;
