import { z } from 'astro/zod';
import type { SchemaContext } from 'astro:content';
import { reference } from 'astro:content';
import { headMetaData } from './common/headMetaData';

export const servicesIndexSchema = ({ image }: SchemaContext) =>
  z.object({
    headMetaData: headMetaData({ image }),
    hero: z.object({
      heading: z.string(),
      subheading: z.string(),
      headingAccent: z.string().optional(),
    }),
    services: z.array(reference('services')),
  });
