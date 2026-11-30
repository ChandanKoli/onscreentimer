import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { TIMER_PRESETS } from './utils/timers.ts';

const validDurationSlugs = new Set(TIMER_PRESETS.map((preset) => preset.slug));

const guides = defineCollection({
	loader: glob({ base: './src/content/guides', pattern: '**/*.md' }),
	schema: z.object({
		slug: z.string(),
		title: z.string(),
		description: z.string(),
		readingTime: z.string(),
		category: z.string(),
		relatedDurations: z
			.array(z.string())
			.min(1)
			.refine((slugs) => slugs.every((slug) => validDurationSlugs.has(slug)), {
				message: 'Every relatedDurations entry must match a valid preset slug in TIMER_PRESETS.',
			}),
		publishedAt: z.coerce.date(),
	}),
});

export const collections = { guides };
