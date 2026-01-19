import { draftMode } from 'next/headers';
import { redirect } from 'next/navigation';

export async function GET(request: Request) {
	const { searchParams } = new URL(request.url);

	// Get the permalink (default to root)
	const resolvedPermalink = searchParams.get('permalink') || '/';

	const dm = await draftMode();
	dm.disable();

	redirect(resolvedPermalink);
}
