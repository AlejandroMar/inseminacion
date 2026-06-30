import { z } from 'astro/zod';
import type { SchemaContext } from 'astro:content';
import { reference } from 'astro:content';
import { headMetaData } from './common/headMetaData';

export const homePageSchema = ({ image }: SchemaContext) =>
  z.object({
    headMetaData: headMetaData({ image }),
    hero: z.object({
      heading: z.string(),
      subheading: z.string(),
      ctaLabel: z.string(),
    }),
    marquee: z.array(z.string()),
    about: z.object({
      heading: z.string(),
      body: z.string(),
      linkLabel: z.string(),
    }),
    services: z.array(reference('services')),
    testimonials: z.array(reference('testimonials')),
    results: z.object({
      heading: z.string(),
      stats: z.array(
        z.object({
          value: z.string(),
          label: z.string(),
        })
      ),
    }),
    purpose: z.object({
      heading: z.string(),
      headingAccent: z.string().optional(),
      body: z.string(),
    }),
  });
