import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export async function GET() {
	const cookieStore = await cookies();
	const loginRedirect = cookieStore.get('optical-login-redirect')?.value;
	cookieStore.set('optical-login-redirect', '', { maxAge: 0 });

	const errorRedirectUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL!);
	errorRedirectUrl.pathname = '/api/auth/login/singpass';
	if (loginRedirect) errorRedirectUrl.searchParams.set('redirect', loginRedirect);
	const refresh_token = cookieStore.get('optical-refresh-token')?.value;
	if (!refresh_token) redirect(errorRedirectUrl.toString());

	const refresh = await fetch(`${process.env.NEXT_PUBLIC_DIRECTUS_URL}/auth/refresh`, {
		method: 'POST',
		body: JSON.stringify({ refresh_token, mode: 'json' }),
		headers: { 'Content-Type': 'application/json' },
	});
	if (refresh.status !== 200) redirect(errorRedirectUrl.toString());

	const { data } = await refresh.json();
	cookieStore.set('optical-access-token', data.access_token, {
		httpOnly: true,
		secure: true,
		sameSite: 'lax',
		maxAge: Math.floor(data.expires / 1000),
	});
	cookieStore.set('optical-refresh-token', data.refresh_token, {
		httpOnly: true,
		secure: true,
		sameSite: 'lax',
		maxAge: 86400,
	});

	redirect(loginRedirect ?? '/');
}
