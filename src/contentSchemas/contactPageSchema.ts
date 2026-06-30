import { z } from 'astro/zod';
import type { SchemaContext } from 'astro:content';
import { headMetaData } from './common/headMetaData';

export const contactPageSchema = ({ image }: SchemaContext) =>
  z.object({
    headMetaData: headMetaData({ image }),
    hero: z.object({
      heading: z.string(),
      subheading: z.string(),
    }),
  });
