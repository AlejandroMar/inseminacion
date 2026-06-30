import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

import { homePageSchema } from './contentSchemas/homePageSchema';
import { aboutPageSchema } from './contentSchemas/aboutPageSchema';
import { servicesSchema } from './contentSchemas/servicesSchema';
import { servicesIndexSchema } from './contentSchemas/servicesIndexSchema';
import { blogSchema } from './contentSchemas/blogSchema';
import { blogIndexSchema } from './contentSchemas/blogIndexSchema';
import { contactPageSchema } from './contentSchemas/contactPageSchema';
import { testimonialsSchema } from './contentSchemas/testimonialsSchema';
import { teamSchema } from './contentSchemas/teamSchema';

const homePage = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/homePage' }),
  schema: homePageSchema,
});

const aboutPage = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/aboutPage' }),
  schema: aboutPageSchema,
});

const services = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/services' }),
  schema: servicesSchema,
});

const servicesIndex = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/servicesIndex' }),
  schema: servicesIndexSchema,
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/blog' }),
  schema: blogSchema,
});

const blogIndex = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blogIndex' }),
  schema: blogIndexSchema,
});

const contactPage = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/contactPage' }),
  schema: contactPageSchema,
});

const testimonials = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/testimonials' }),
  schema: testimonialsSchema,
});

const team = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/team' }),
  schema: teamSchema,
});

export const collections = {
  homePage,
  aboutPage,
  services,
  servicesIndex,
  blog,
  blogIndex,
  contactPage,
  testimonials,
  team,
};
