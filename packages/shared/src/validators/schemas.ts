import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
});

export const registerSchema = z.object({
  name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
  username: z.string().min(3, 'El username debe tener al menos 3 caracteres').regex(/^[a-zA-Z0-9_]+$/, 'Solo letras, números y guiones bajos'),
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Las contraseñas no coinciden',
  path: ['confirmPassword'],
});

export const postSchema = z.object({
  content: z.string().max(2000, 'El contenido no puede tener más de 2000 caracteres').optional(),
  visibility: z.enum(['public', 'followers', 'private']),
}).refine((data) => data.content || true, {
  message: 'El post debe tener contenido',
});

export const commentSchema = z.object({
  content: z.string().min(1, 'El comentario no puede estar vacío').max(500, 'El comentario no puede tener más de 500 caracteres'),
});

export const profileSchema = z.object({
  name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
  username: z.string().min(3, 'El username debe tener al menos 3 caracteres').regex(/^[a-zA-Z0-9_]+$/, 'Solo letras, números y guiones bajos'),
  bio: z.string().max(150, 'La bio no puede tener más de 150 caracteres').optional(),
  website: z.string().url('URL inválida').optional().or(z.literal('')),
  location: z.string().max(100, 'La ubicación no puede tener más de 100 caracteres').optional(),
});

export const messageSchema = z.object({
  content: z.string().max(5000, 'El mensaje no puede tener más de 5000 caracteres').optional(),
}).refine((data) => data.content, {
  message: 'El mensaje no puede estar vacío',
});

export const settingsSchema = z.object({
  is_private: z.boolean(),
  email_notifications: z.boolean(),
  push_notifications: z.boolean(),
  theme: z.enum(['light', 'dark', 'system']),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type PostInput = z.infer<typeof postSchema>;
export type CommentInput = z.infer<typeof commentSchema>;
export type ProfileInput = z.infer<typeof profileSchema>;
export type MessageInput = z.infer<typeof messageSchema>;
export type SettingsInput = z.infer<typeof settingsSchema>;
