import { fetchSiteData } from '@/lib/directus/fetchers';
import { NextRequest, NextResponse } from 'next/server';

export default async function middleware(request: NextRequest, response: NextResponse) {
	const { globals } = await fetchSiteData();
	if (globals.optical_meta_csp) {
		response.headers.set(
			'Content-Security-Policy',
			globals.optical_meta_csp
				.split('\n')
				.map((line) => line.trim())
				.filter(Boolean)
				.join(' '),
		);
	}

	return response;
}
