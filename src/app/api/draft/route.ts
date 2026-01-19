import { draftMode } from 'next/headers';
import { fetchPageData } from '@/lib/directus/fetchers';
import { redirect, RedirectType } from 'next/navigation';

export async function GET(request: Request) {
	const { searchParams } = new URL(request.url);

	// Check the secret and next parameters
	// This secret should only be known to this Route Handler and the CMS
	const secret = searchParams.get('secret');
	if (secret !== process.env.DRAFT_MODE_SECRET) {
		return new Response('Invalid token', { status: 401 });
	}

	// Get the permalink (default to root)
	const resolvedPermalink = searchParams.get('permalink') || '/';

	let page;
	try {
		// Fetch the headless CMS to check if the provided `permalink` exists
		const permalink = searchParams.get('permalink') || '/';
		page = await fetchPageData(permalink);

		// Enable Draft Mode by setting the cookie
		const draft = await draftMode();
		draft.enable();
	} catch (error) {
		console.error('Error fetching page data:', error);

		// If the permalink doesn't exist prevent draft mode from being enabled
		return new Response('Invalid permalink', { status: 401 });
	}

	if (!page) {
		return new Response('Invalid permalink', { status: 401 });
	}

	// Redirect to the path from the fetched post
	// We don't redirect to searchParams.slug as that might lead to open redirect vulnerabilities
	redirect(process.env.NEXT_PUBLIC_SITE_URL + page.permalink, RedirectType.replace);
}
