import { revalidatePath } from 'next/cache';
import type { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
	const { searchParams } = new URL(request.url);

	// Check the secret
	// This secret should only be known to this Route Handler and the CMS
	const secret = searchParams.get('secret');
	if (secret !== process.env.CACHE_REVALIDATE_SECRET) {
		return new Response('Invalid token', { status: 401 });
	}

	const path = request.nextUrl.searchParams.get('path');
	if (path) {
		revalidatePath(path);

		return Response.json({ revalidated: true, now: Date.now() });
	}

	return Response.json({
		revalidated: false,
		now: Date.now(),
		message: 'Missing path to revalidate',
	});
}
