import { Redirect } from '@/types/directus-schema';
import { useDirectus, useDirectusNoCache } from './directus';
import { readItems, readItem, readSingleton } from '@directus/sdk';
import { cache } from 'react';

import { getOpticalBlockFields } from './optical/fetchers';

/**
 * Fetches page data by permalink, including all nested blocks.
 */

export const fetchPageData = async (permalink: string) => {
	const { directus, readItems } = useDirectus();
	try {
		const pageData = await directus.request(
			readItems('pages', {
				filter: { permalink: { _eq: permalink } },
				limit: 1,
				fields: [
					'title',
					'seo',
					'id',
					'permalink',
					{
						blocks: [
							'id',
							'background',
							'collection',
							'item',
							'sort',
							'hide_block',
							{
								item: {
									block_richtext: ['id', 'tagline', 'headline', 'content', 'alignment'],
									...getOpticalBlockFields(),
								},
							},
						],
					},
				],
				deep: {
					blocks: { _sort: ['sort'], _filter: { hide_block: { _neq: true } } },
				},
			}),
		);

		if (!pageData.length) {
			throw new Error('Page not found');
		}

		const page = pageData[0];

		return page;
	} catch (error) {
		console.error(`Error fetching page data: ${permalink}`, error);
		throw new Error(`Failed to fetch page ${permalink}: ${error}`);
	}
};

/**
 * Fetches page data by permalink WITHOUT caching.
 * For dynamic routes that need fresh data on every request.
 * Wrapped with React cache() to deduplicate calls within the same request only.
 */
export const fetchPageDataNoCache = cache(async (permalink: string) => {
	const { directus, readItems } = useDirectusNoCache();
	try {
		const pageData = await directus.request(
			readItems('pages', {
				filter: { permalink: { _eq: permalink } },
				limit: 1,
				fields: [
					'title',
					'seo',
					'id',
					'permalink',
					{
						blocks: [
							'id',
							'background',
							'collection',
							'item',
							'sort',
							'hide_block',
							{
								item: {
									block_richtext: ['id', 'tagline', 'headline', 'content', 'alignment'],
									...getOpticalBlockFields(),
								},
							},
						],
					},
				],
				deep: {
					blocks: { _sort: ['sort'], _filter: { hide_block: { _neq: true } } },
				},
			}),
		);

		if (!pageData.length) {
			throw new Error('Page not found');
		}

		console.debug("Fetched page data", {permalink})
		const page = pageData[0];

		return page;
	} catch (error) {
		console.error(`Error fetching page data (no cache): ${permalink}`, error);
		throw new Error(`Failed to fetch page ${permalink}: ${error}`);
	}
});

/**
 * Fetches global site data, header navigation, and footer navigation.
 */
export const fetchSiteData = async () => {
	const { directus } = useDirectus();

	try {
		const [globals, headerNavigation, footerNavigation] = await Promise.all([
			directus.request(
				readSingleton('globals', {
					fields: [
						'id',
						'title',
						'description',
						'logo',
						'logo_dark_mode',
						'logo_vertical_offset',
						'social_links',
						'accent_color',
						'favicon',
						'optical_meta_robots',
						'optical_meta_csp',
						'optical_meta_head',
						'optical_meta_body',
						'searchsg_client_id',
					],
				}),
			),
			directus.request(
				readItem('navigation', 'main', {
					fields: [
						'id',
						'title',
						{
							items: [
								'id',
								'title',
								'type',
								'url',
								{
									page: ['permalink'],
									children: ['id', 'title', 'url', { page: ['permalink'] }],
								},
							],
						},
					],
					deep: { items: { _sort: ['sort'] } },
				}),
			),
			directus.request(
				readItem('navigation', 'footer', {
					fields: [
						'id',
						'title',
						{
							items: [
								'id',
								'title',
								'type',
								'url',
								{
									page: ['permalink'],
									children: ['id', 'title', 'url', { page: ['permalink'] }],
								},
							],
						},
					],
				}),
			),
		]);

		return { globals, headerNavigation, footerNavigation };
	} catch (error) {
		console.error('Error fetching site data:', error);
		throw new Error('Failed to fetch site data');
	}
};

export async function fetchRedirects(): Promise<Pick<Redirect, 'url_from' | 'url_to' | 'response_code'>[]> {
	const { directus } = useDirectus();
	const response = await directus.request(
		readItems('redirects', {
			filter: {
				_and: [
					{
						url_from: { _nnull: true },
					},
					{
						url_to: { _nnull: true },
					},
				],
			},
			fields: ['url_from', 'url_to', 'response_code'],
		}),
	);

	return response || [];
}
