import { fetchPageData } from '@/lib/directus/fetchers';
import { PageBlock } from '@/types/directus-schema';
import { getPublishedPage } from '@/lib/published/fetchers';
import { draftMode } from 'next/headers';
import { notFound } from 'next/navigation';
import PageClient from './PageClient';
import PreviewWrapper from '@/components/layout/PreviewWrapper';

export async function generateMetadata({ params }: { params: Promise<{ permalink?: string[] }> }) {
	const { permalink } = await params;
	const permalinkSegments = permalink || [];
	const resolvedPermalink = `/${permalinkSegments.join('/')}`.replace(/\/$/, '') || '/';

	try {
		const { isEnabled } = await draftMode();
		const page = isEnabled ? await fetchPageData(resolvedPermalink) : await getPublishedPage(resolvedPermalink);
		if (!page) return;

		return {
			title: page.seo?.title ?? page.title ?? '',
			description: page.seo?.meta_description ?? '',
			openGraph: {
				title: page.seo?.title ?? page.title ?? '',
				description: page.seo?.meta_description ?? '',
				url: `${process.env.NEXT_PUBLIC_SITE_URL}${resolvedPermalink}`,
				type: 'website',
			},
		};
	} catch (error) {
		console.error('Error loading page metadata:', error);

		return;
	}
}

export const revalidate = 60;

export async function generateStaticParams() {
	return [{ permalink: undefined }, { permalink: ['about-us'] }, { permalink: ['privacy-policy'] }];
}

export default async function Page({ params }: { params: Promise<{ permalink?: string[] }> }) {
	const { permalink } = await params;
	const permalinkSegments = permalink || [];
	const resolvedPermalink = `/${permalinkSegments.join('/')}`.replace(/\/$/, '') || '/';

	try {
		const { isEnabled } = await draftMode();
		const page = isEnabled ? await fetchPageData(resolvedPermalink) : await getPublishedPage(resolvedPermalink);
		if (!page || !page.blocks) {
			notFound();
		}
		const blocks: PageBlock[] = page.blocks.filter(
			(block: any): block is PageBlock => typeof block === 'object' && block.collection,
		);

		if (isEnabled) {
			return (
				<PreviewWrapper permalink={resolvedPermalink}>
					<PageClient sections={blocks} pageId={page.id} />
				</PreviewWrapper>
			);
		}

		return <PageClient sections={blocks} pageId={page.id} />;
	} catch (error) {
		console.error('Error loading page:', error);
		notFound();
	}
}
