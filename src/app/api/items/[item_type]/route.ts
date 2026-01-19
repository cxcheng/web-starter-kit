import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
	function getLastPathElement(url: string): string {
		return (
			url
				.split('/')
				.filter((segment) => segment !== '')
				.pop() || ''
		);
	}

	try {
		// Parse the URL and query parameters
		const collection = getLastPathElement(req.nextUrl.pathname);

		// Validate that collection is provided
		if (!collection || typeof collection !== 'string') {
			return NextResponse.json({ error: 'Collection parameter is required and must be a string.' }, { status: 400 });
		}

		// Remove collection from searchParams and keep all other params
		const forwardParams = new URLSearchParams(req.nextUrl.searchParams);
		forwardParams.delete('collection');

		// Always add meta=filter_count parameter for CMS
		forwardParams.set('meta', 'filter_count');

		// Get the Directus URL from environment variables
		const directusUrl = process.env.NEXT_PUBLIC_DIRECTUS_URL;

		if (!directusUrl) {
			return NextResponse.json({ error: 'Directus URL is not configured.' }, { status: 500 });
		}

		// Construct the Directus API endpoint with query parameters
		const directusEndpoint = `${directusUrl}/items/${collection}${forwardParams.toString() ? '?' + forwardParams.toString() : ''}`;

		// Forward the request to Directus
		const directusResponse = await fetch(directusEndpoint, {
			method: 'GET',
			next: { revalidate: 60 },
			/* calvinc: FUTURE - look into authorization token, but only support public for now
			headers: {
				// Forward any authorization headers if present
				...(request.headers.get('authorization') && {
					'Authorization': request.headers.get('authorization')!
				}),
			},
            */
		});

		// Get the response body
		const responseData = await directusResponse.json();

		// Return the response with the same status and body as Directus
		return NextResponse.json(responseData, {
			status: directusResponse.status,
			headers: {
				// Forward relevant headers from Directus response
				...(directusResponse.headers.get('content-type') && {
					'Content-Type': directusResponse.headers.get('content-type')!,
				}),
			},
		});
	} catch (error) {
		console.error('Error in items API:', error);

		// Handle network or other errors
		return NextResponse.json({ error: 'Failed to process request.' }, { status: 500 });
	}
}
