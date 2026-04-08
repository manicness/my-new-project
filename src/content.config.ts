import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
	// Load Markdown and MDX files in the `src/content/blog/` directory.
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	// Type-check frontmatter using a schema
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			date: z.coerce.date(),
			image: z.optional(image()),
			embedId: z.string(),
			books: z.array(z.string()).default([]),
			author: z.string().optional(),
			tags: z.array(z.string()).optional(),
			draft: z.boolean().optional(),
		}),
});

export const collections = { blog };
