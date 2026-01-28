import { z } from "zod";

// Мы убираем Drizzle, так как база данных больше не нужна.
// Оставляем только Zod схемы для валидации данных.

export const insertMessageSchema = z.object({
  name: z.string().min(2, "Имя слишком короткое"),
  email: z.string().email("Некорректный email"),
  message: z.string().min(10, "Сообщение должно быть не менее 10 символов"),
});

export const insertProjectSchema = z.object({
  title: z.string(),
  description: z.string(),
  imageUrl: z.string(),
});

export type Message = z.infer<typeof insertMessageSchema> & { id: number; createdAt: string };
export type InsertMessage = z.infer<typeof insertMessageSchema>;

export type Project = z.infer<typeof insertProjectSchema> & { id: number };
export type InsertProject = z.infer<typeof insertProjectSchema>;
