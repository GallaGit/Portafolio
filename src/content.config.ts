import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const pr = z.object({ title: z.string(), url: z.string().url() });

const projects = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    description_en: z.string(),
    stack: z.array(z.string()),
    repo: z.string().url().optional(),
    demo: z.string().url().optional(),
    image: z.string().optional(),
    featured: z.boolean().default(false),
    kind: z.enum(["personal", "colaboracion"]),
    role: z.string().optional(),
    role_en: z.string().optional(),
    video: z.string().url().optional(),
    prs: z.array(pr).optional(),
    prs_url: z.string().url().optional(),
    order: z.number().default(99),
    draft_review: z.boolean().default(false),
  }),
});

export const collections = { projects };
