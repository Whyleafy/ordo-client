import z from "zod";

const loginValidationSchema = z.object({
  email: z
    .string()
    .trim()
    .nonempty({ message: "Обязательное поле" })
    .toLowerCase()
    .email(),
  password: z.string().nonempty({ message: "Обязательное поле" }),
});

export type LoginData = z.infer<typeof loginValidationSchema>;
