import type { Page } from '@/types/directus-schema';
import { cache } from 'react';

//fetch published s3 JSON from s3 bucket
const OPTICAL_PUBLISHED_BASE = process.env.OPTICAL_PUBLISHED_URL;

if (!OPTICAL_PUBLISHED_BASE) {
	throw new Error('Missing environment variable: OPTICAL_PUBLISHED_URL');
}

function encodePermalink(permalink: string) {
	return encodeURIComponent(encodeURIComponent(permalink));
}

//content only changes when new changes are published
async function get<T>(path: string): Promise<T> {
	if (typeof path !== 'string' || !path.startsWith('/')) {
		throw new Error(`Expecting string starting with / : ${path}`);
	}
	const url = `${OPTICAL_PUBLISHED_BASE}${path}`;
	const res = await fetch(url, { next: { revalidate: 60 } });
	if (!res.ok) {
		let body = '';
		try {
			body = await res.text();
		} catch (error) {
			console.error(error);
		}
		throw new Error(`Published fetch failed: ${res.status} ${res.statusText} @ ${url}\n${body}`);
	}

	try {
		return (await res.json()) as T;
	} catch (error) {
		throw new Error(`Failed to parse JSON from ${url}`);
	}
}

/**
 * Fetches published page data from S3.
 * Wrapped with React cache() to deduplicate calls within the same request.
 */
export const getPublishedPage = cache(async (permalink: string): Promise<Page> => {
	if (!permalink.startsWith('/')) {
		throw new Error(`Invalid permalink: "${permalink}"`);
	}
	const encoded = encodePermalink(permalink);

	return get<Page>(`/collections/pages/${encoded}.json`);
});
