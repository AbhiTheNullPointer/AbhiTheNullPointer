import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const link = z.url().nullish();
const icon = z.enum(['globe', 'qr', 'phones', 'folder', 'text', 'resume', 'wifi', 'unlock', 'code', 'check', 'desktop', 'laptop', 'terminal', 'phone', 'tablet']);

const apps = defineCollection({
  // The folder name is the public path, so it is never changed or shortened here.
  loader: glob({
    base: './src/content/apps',
    pattern: '*/index.md',
    generateId: ({ entry }) => entry.split('/')[0],
  }),
  schema: ({ image }) =>
    z
      .object({
        name: z.string(),
        tagline: z.string(),
        summary: z.string().max(160),
        icon: image(),
        package: z.string(),
        version: z.string(),
        minAndroid: z.string(),
        price: z.string().default('Free'),
        languages: z.array(z.enum(['en', 'hi'])).min(1),
        source: z.enum(['open', 'closed']),
        status: z.enum(['coming-soon', 'released', 'retired']),
        play: link,
        apk: link,
        repo: link,
        website: link,
        featured: z.boolean().default(false),
        order: z.number().default(99),
        screenshots: z.array(z.object({ src: image(), title: z.string(), alt: z.string().min(1) })).default([]),
        // Picture for shared links, 1200 x 630. Without it the picture of the site is used.
        preview: image().optional(),
        devices: z.array(z.object({ icon, name: z.string() })).default([]),
        features: z.array(z.object({ icon, title: z.string(), text: z.string() })),
        steps: z.array(z.string()),
        notes: z.array(z.object({ icon, text: z.string() })).default([]),
      })
      .refine((app) => app.source !== 'open' || app.repo, {
        message: 'An open source app needs a repo link.',
        path: ['repo'],
      }),
});

const legalText = z.object({
  title: z.string(),
  lang: z.enum(['en', 'hi']),
  updated: z.date().nullish(),
});

// <app>/privacy-policy.en, <app>/terms.hi and so on
const appLegal = defineCollection({
  loader: glob({
    base: './src/content/apps',
    pattern: '*/{privacy-policy,terms}.{en,hi}.md',
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  }),
  schema: legalText.extend({ app: z.string() }),
});

const siteLegal = defineCollection({
  loader: glob({
    base: './src/content/site',
    pattern: '*.md',
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  }),
  schema: legalText,
});

const websites = defineCollection({
  loader: glob({ base: './src/content/websites', pattern: '*.md' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      url: z.url(),
      text: z.string(),
      image: image().optional(),
      imageAlt: z.string().default(''),
      repo: link,
      label: z.string(),
      featured: z.boolean().default(false),
      hidden: z.boolean().default(false),
      order: z.number().default(99),
    }),
});

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '*.md' }),
  schema: z.object({
    name: z.string(),
    text: z.string(),
    language: z.string(),
    licence: z.string(),
    repo: z.url(),
    order: z.number().default(99),
  }),
});

export const collections = { apps, appLegal, siteLegal, websites, projects };
