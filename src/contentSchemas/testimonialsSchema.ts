import { z } from 'astro/zod';
import type { SchemaContext } from 'astro:content';

export const testimonialsSchema = (_ctx: SchemaContext) =>
  z.object({
    author: z.string(),
    location: z.string().optional(),
    body: z.string(),
    rating: z.number().min(1).max(5).optional(),
  });
