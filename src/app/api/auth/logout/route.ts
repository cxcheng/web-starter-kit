import { cookies } from 'next/headers';

export async function POST() {
	const cookieStore = await cookies();
	cookieStore.set('optical-access-token', '', { maxAge: 0, path: '/' });
	cookieStore.set('optical-refresh-token', '', { maxAge: 0, path: '/' });

	return new Response(null, { status: 204 });
}
