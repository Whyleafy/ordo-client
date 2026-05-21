import z from "zod";

export const createWorkspaceSchema = z.object({
  file: z
    .instanceof(File, {
      message: "Файл обязателен",
    })
    .refine((file) => file.size <= 5 * 1024 * 1024, {
      message: "Максимальный размер 5MB",
    })
    .refine(
      (file) => ["image/png", "image/jpeg", "image/webp"].includes(file.type),
      {
        message: "Только PNG/JPEG/WEBP",
      },
    ),
  name: z.string().min(1, { message: "Это поле обязательно" }),
  description: z
    .string()
    .min(2, { message: "Слишком короткое описание" })
    .optional()
    .or(z.literal("")),
});

export type CreateWorkspaceData = z.infer<typeof createWorkspaceSchema>;
