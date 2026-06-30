import { z } from 'astro/zod';
import type { SchemaContext } from 'astro:content';
import { headMetaData } from './common/headMetaData';

export const blogIndexSchema = ({ image }: SchemaContext) =>
  z.object({
    headMetaData: headMetaData({ image }),
    hero: z.object({
      eyebrow: z.string(),
      heading: z.string(),
      subheading: z.string(),
      ctaLabel: z.string(),
    }),
  });
