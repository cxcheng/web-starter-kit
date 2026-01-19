import { fetchRedirects } from '@/lib/directus/fetchers';
import { NextRequest, NextResponse } from 'next/server';

export default async function middleware(request: NextRequest, response: NextResponse) {
	const redirects = await fetchRedirects();
	for (const redirect of redirects) {
		if (!redirect.url_to || request.nextUrl.pathname !== redirect.url_from) continue;
		const status = parseInt(redirect.response_code || '307');
		if (isNaN(status)) continue;
		const isAbsolute = /^https?:\/\//i.test(redirect.url_to);
		const redirectUrl = isAbsolute ? redirect.url_to : process.env.NEXT_PUBLIC_SITE_URL + redirect.url_to;

		return NextResponse.redirect(redirectUrl, { status });
	}

	return response;
}
