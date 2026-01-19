import { fetchPageDataNoCache } from '@/lib/directus/fetchers';
import { PageBlock } from '@/types/directus-schema';
import { notFound } from 'next/navigation';
import PageClient from '@/app/[[...permalink]]/PageClient';

// Dynamic SSR route with cache: 'no-store' - direct CMS queries every request - using fetchPageDataNoCache
// USE FOR: Realtime content needs, editor testing, QA validation (always latest data)
// AVOID FOR: Production traffic (higher latency, increased CMS load, no CDN benefits)
// 
// Compare: /[[...permalink]] has revalidate=60, uses published JSON, CDN cacheable

export async function generateMetadata({ params }: { params: Promise<{ permalink: string[] }> }) {
	const { permalink } = await params;
	const permalinkSegments = permalink || [];
	const resolvedPermalink = permalinkSegments ? `/${permalinkSegments.join('/')}`.replace(/\/$/, '') || '/' : '/';

	try {
		// Always fetch fresh from CMS (no cache)
		const page = await fetchPageDataNoCache(resolvedPermalink);
		if (!page) return {};

		return {
			title: page.seo?.title ?? page.title ?? '',
			description: page.seo?.meta_description ?? '',
			openGraph: {
				title: page.seo?.title ?? page.title ?? '',
				description: page.seo?.meta_description ?? '',
				url: `${process.env.NEXT_PUBLIC_SITE_URL}/dynamic${resolvedPermalink}`,
				type: 'website',
			},
		};
	} catch (error) {
		console.error('Error loading dynamic page metadata:', error);

		return {};
	}
}

export default async function DynamicPage({ params }: { params: Promise<{ permalink: string[] }> }) {
	const { permalink } = await params;
	const permalinkSegments = permalink || [];
	const resolvedPermalink = permalinkSegments ? `/${permalinkSegments.join('/')}`.replace(/\/$/, '') || '/' : '/';

	try {
		// Always fetch fresh from CMS (no cache, no published JSON)
		const page = await fetchPageDataNoCache(resolvedPermalink);
		
		if (!page || !page.blocks) {
			notFound();
		}
		
		const blocks: PageBlock[] = page.blocks.filter(
			(block: any): block is PageBlock => typeof block === 'object' && block.collection,
		);

		return <PageClient sections={blocks} pageId={page.id} />;
	} catch (error) {
		console.error('Error loading dynamic page:', error);
		notFound();
	}
}
