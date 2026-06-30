import { z } from 'astro/zod';
import type { SchemaContext } from 'astro:content';
import { headMetaData } from './common/headMetaData';

export const aboutPageSchema = ({ image }: SchemaContext) =>
  z.object({
    headMetaData: headMetaData({ image }),
    hero: z.object({
      heading: z.string(),
      subheading: z.string(),
      headingAccent: z.string().optional(),
    }),
    mission: z.object({
      heading: z.string(),
      body: z.string(),
    }),
    vision: z.object({
      heading: z.string(),
      body: z.string(),
    }),
  });
