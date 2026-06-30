import { z } from 'astro/zod';
import type { SchemaContext } from 'astro:content';

export const teamSchema = ({ image }: SchemaContext) =>
  z.object({
    name: z.string(),
    role: z.string(),
    bio: z.string(),
    image: image().optional(),
    order: z.number().optional(),
  });
