import { getCollection } from 'astro:content';
import { SITE_CONFIG } from '../site.config';
import { ACTIVE_LOCALES } from '../i18n/config';
import { TIMER_PRESETS } from '../utils/timers';

export async function GET() {
	// Discover existing product guide pages
	const guideModules = import.meta.glob('./guide/*.astro');
	const guideSlugs = Object.keys(guideModules).map((filePath) => {
		const basename = filePath.split('/').pop()?.replace('.astro', '');
		return basename === 'index' ? 'guide' : `guide/${basename}`;
	});

	// Editorial guides content collection entries
	const editorialGuides = await getCollection('guides');
	const editorialGuideSlugs = editorialGuides.map((entry) => `guides/${entry.id}`);

	// Core localized static pages (present across all locales)
	const localizedStaticPages = [
		'',
		'stopwatch',
		'guide',
		'faq',
		'privacy',
		'terms',
		'contact',
		'tools/weeklist',
	];

	// English-only trust, editorial, and duration pages
	const englishStaticPages = [
		'',
		'about',
		'contact',
		'privacy-policy',
		'terms',
		'stopwatch',
		'guide',
		'guides',
		'faq',
		'tools/weeklist',
	];
	const durationPages = TIMER_PRESETS.map((d) => `timer/${d.slug}`);

	const allPaths: string[] = [
		...englishStaticPages,
		...guideSlugs,
		...editorialGuideSlugs,
		...durationPages,
	];

	// Add indexable localized paths (non-English timer variants are noindex, follow)
	for (const locale of ACTIVE_LOCALES) {
		if (locale.isDefault) continue;
		const prefix = locale.prefix.replace(/^\//, '');
		for (const pagePath of [...localizedStaticPages, ...guideSlugs]) {
			const fullPath = pagePath === '' ? prefix : `${prefix}/${pagePath}`;
			allPaths.push(fullPath);
		}
	}

	const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
	${allPaths
		.map((pagePath) => {
			const url = new URL(pagePath, SITE_CONFIG.url).href;
			const finalUrl = url.endsWith('/') ? url : `${url}/`;
			return `
	<url>
		<loc>${finalUrl}</loc>
	</url>`;
		})
		.join('')}
</urlset>`.trim();

	return new Response(sitemap, {
		headers: {
			'Content-Type': 'application/xml',
			'Cache-Control': 'public, max-age=3600',
		},
	});
}
