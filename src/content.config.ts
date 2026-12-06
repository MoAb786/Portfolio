import { z, defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    tags: z.array(z.string()),
    domains: z.array(z.string()).optional(),
    date: z.string(),
    context: z.string(),
    featured: z.boolean(),
    short: z.string(),
    architecture: z.array(z.object({
      label: z.string(),
      value: z.string(),
    })).optional(),
    result: z.string().optional(),
    resultNote: z.string().optional(),
    achievement: z.string().optional(),
    links: z.object({
      github: z.string().nullable().optional(),
      demo: z.string().nullable().optional(),
    }).optional(),
    awards: z.array(z.string()).optional(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
  }),
});

const experience = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/experience" }),
  schema: z.object({
    role: z.string(),
    org: z.string(),
    date: z.string(),
    bullets: z.array(z.string()),
  }),
});

const achievements = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/achievements" }),
  schema: z.object({
    title: z.string(),
    detail: z.string(),
  }),
});

export const collections = {
  projects,
  experience,
  achievements,
};
