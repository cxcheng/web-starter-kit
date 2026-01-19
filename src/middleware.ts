import authorizationMiddleware, { config as authorizationConfig } from '@/middlewares/authorization';
import cspMiddleware from '@/middlewares/csp';
import redirectsMiddleware from '@/middlewares/redirects';
import { NextRequest, NextResponse } from 'next/server';

const startsWith = (request: NextRequest, startsWith: string[]): boolean => {
	return startsWith.map((path) => request.nextUrl.pathname.startsWith(path)).includes(true);
};

export default async function middleware(request: NextRequest) {
	let response = NextResponse.next();
	if (startsWith(request, authorizationConfig.startsWith)) response = await authorizationMiddleware(request, response);
	if (response.redirected) return response;
	response = await redirectsMiddleware(request, response);
	if (response.redirected) return response;
	response = await cspMiddleware(request, response);

	return response;
}

export const config = {
	// NextJS Middleware Matchers. See https://nextjs.org/docs/app/api-reference/file-conventions/middleware#matcher
	matcher: [{ source: '/((?!api|_next|.*\\..*).*)' }],
};
