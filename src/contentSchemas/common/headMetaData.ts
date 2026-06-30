import { z } from 'astro/zod';
import type { SchemaContext } from 'astro:content';

export const headMetaData = ({ image }: SchemaContext) =>
  z.object({
    title: z.string(),
    description: z.string(),
    ogImage: image().optional(),
    noindex: z.boolean().optional(),
  });
