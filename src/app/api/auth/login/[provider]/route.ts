import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { jwtVerify } from 'jose';

const verifyAccessToken = async (token: string): Promise<boolean> => {
	try {
		await jwtVerify(token, new TextEncoder().encode(process.env.OPTICAL_CONTENT_STUDIO_SECRET || ''));

		return true;
	} catch (err) {
		return false;
	}
};

export async function GET(request: NextRequest, { params }: { params: Promise<{ provider: string }> }) {
	const { provider } = await params;
	const cookieStore = await cookies();

	const redirectParam = request.nextUrl.searchParams.get('redirect');
	const accessToken = request.cookies.get('optical-access-token')?.value;
	if (accessToken && (await verifyAccessToken(accessToken))) {
		redirect(redirectParam ?? '/');
	}

	if (redirectParam) {
		cookieStore.set('optical-login-redirect', redirectParam, {
			httpOnly: true,
			secure: true,
			sameSite: 'none',
			maxAge: 300,
		});
	}

	const providerLoginUrl = new URL(`${process.env.NEXT_PUBLIC_DIRECTUS_URL}/auth/login/${provider}`);
	providerLoginUrl.searchParams.append('redirect', `${process.env.NEXT_PUBLIC_SITE_URL}/api/auth/callback`);

	return redirect(providerLoginUrl.toString());
}
