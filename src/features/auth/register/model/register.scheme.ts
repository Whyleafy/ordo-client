import z from "zod";

const registerFieldsSchema = z.object({
  name: z
    .string()
    .trim()
    .nonempty({ error: "Обязательное поле" })
    .regex(/^[A-Za-zА-Яа-яЁё]+$/, "Разрешены только буквы")
    .min(2, { error: "Минимум 2 символа" })
    .max(255, { error: "Максимум 255 символов" }),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .nonempty({ error: "Обязательное поле" })
    .email({ error: "Некорректный email адрес" })
    .max(255, { error: "Максимум 255 символов" }),
  password: z
    .string()
    .nonempty({ error: "Обязательное поле" })
    .min(6, { error: "Пароль должен содержать минимум 6 символов" })
    .regex(/^(?!\d+$).+$/, "Пароль слишком простой"),
  confirmPassword: z
    .string()
    .nonempty({ error: "Обязательное поле" })
    .min(6, { error: "Пароль должен содержать минимум 6 символов" }),
});

export const registerStep1Schema = registerFieldsSchema.pick({ name: true });
export const registerStep2Schema = registerFieldsSchema.pick({ email: true });
export const registerStep3Schema = registerFieldsSchema
  .pick({ password: true, confirmPassword: true })
  .refine(({ password, confirmPassword }) => password === confirmPassword, {
    message: "Пароли не совпадают",
    path: ["confirmPassword"],
  });

export type RegisterStep1Data = z.infer<typeof registerStep1Schema>;
export type RegisterStep2Data = z.infer<typeof registerStep2Schema>;
export type RegisterStep3Data = z.infer<typeof registerStep3Schema>;

export const registerSchema = registerFieldsSchema.refine(
  ({ password, confirmPassword }) => password === confirmPassword,
  {
    message: "Пароли не совпадают",
    path: ["confirmPassword"],
  }
);

export type RegisterData = z.infer<typeof registerFieldsSchema>;
