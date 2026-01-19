import { jwtVerify } from 'jose';
import { NextRequest, NextResponse } from 'next/server';

const verifyAccessToken = async (token: string): Promise<boolean> => {
	try {
		await jwtVerify(token, new TextEncoder().encode(process.env.OPTICAL_CONTENT_STUDIO_SECRET || ''));

		return true;
	} catch (err) {
		return false;
	}
};

const invalidCredentialsResponse = (currentRoute: string) => {
	const redirect = new URL(process.env.NEXT_PUBLIC_SITE_URL || '');
	redirect.pathname = '/api/auth/login/singpass';
	redirect.searchParams.append('redirect', currentRoute);

	return NextResponse.redirect(redirect);
};

export default async function middleware(request: NextRequest, response: NextResponse) {
	const accessToken = request.cookies.get('optical-access-token')?.value;
	if (accessToken && (await verifyAccessToken(accessToken))) return NextResponse.next();
	const searchParams = request.nextUrl.searchParams.toString();
	const currentRoute = request.nextUrl.pathname + (searchParams ? `?${searchParams}` : '');
	const refresh_token = request.cookies.get('optical-refresh-token')?.value;
	if (!refresh_token) return invalidCredentialsResponse(currentRoute);

	const refresh = await fetch(`${process.env.NEXT_PUBLIC_DIRECTUS_URL}/auth/refresh`, {
		method: 'POST',
		body: JSON.stringify({ refresh_token, mode: 'json' }),
		headers: { 'Content-Type': 'application/json' },
	});

	if (refresh.status !== 200) return invalidCredentialsResponse(currentRoute);
	const { data } = await refresh.json();
	response.cookies.set('optical-access-token', data.access_token, {
		httpOnly: true,
		secure: true,
		sameSite: 'strict',
		maxAge: Math.floor(data.expires / 1000),
	});
	response.cookies.set('optical-refresh-token', data.refresh_token, {
		httpOnly: true,
		secure: true,
		sameSite: 'strict',
		maxAge: 86400,
	});

	return response;
}

export const config = {
	startsWith: ['/dashboard'],
};
