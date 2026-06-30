import { z } from 'astro/zod';
import type { SchemaContext } from 'astro:content';
import { headMetaData } from './common/headMetaData';

export const blogSchema = ({ image }: SchemaContext) =>
  z.object({
    headMetaData: headMetaData({ image }),
    title: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string(),
    tags: z.array(z.string()).optional(),
    coverImage: image().optional(),
    coverImageAlt: z.string().optional(),
  });
