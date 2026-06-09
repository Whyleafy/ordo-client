import z from "zod";

const Colors = {
  RED: "RED",
  GREEN: "GREEN",
  YELLOW: "YELLOW",
  TEAL: "TEAL",
  BLUE: "BLUE",
} as const;

export const createProjectSchema = z.object({
  name: z.string().nonempty({ message: "Имя не может быть пустым!" }),
  description: z
    .string()
    .min(2, { message: "Слишком короткое описание" })
    .optional()
    .or(z.literal("")),
  color: z.enum([
    Colors.RED,
    Colors.GREEN,
    Colors.YELLOW,
    Colors.TEAL,
    Colors.BLUE,
  ]),
});

export type CreateProjectData = z.infer<typeof createProjectSchema>;
