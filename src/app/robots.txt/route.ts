import { fetchSiteData } from '@/lib/directus/fetchers';
import { NextResponse } from 'next/server';

export async function GET() {
	const { globals } = await fetchSiteData();

	return new NextResponse(globals.optical_meta_robots, {
		headers: { 'Content-Type': 'text/plain' },
	});
}
