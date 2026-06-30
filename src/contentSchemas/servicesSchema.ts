import { z } from 'astro/zod';
import type { SchemaContext } from 'astro:content';
import { headMetaData } from './common/headMetaData';

export const servicesSchema = ({ image }: SchemaContext) =>
  z.object({
    headMetaData: headMetaData({ image }),
    title: z.string(),
    summary: z.string(),
    image: image(),
    order: z.number().optional(),
  });
