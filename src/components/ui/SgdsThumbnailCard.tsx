'use client';

import Image from 'next/image';
import Link from 'next/link';
import { getLinkAttributes } from '@/lib/utils';

import type { SgdsCard } from '@/types/directus-schema';

interface SgdsThumbnailCardProps {
	data: Partial<SgdsCard>;
}

export default function SgdsThumbnailCard({ data }: SgdsThumbnailCardProps) {
	const attributes: Record<string, string> = {};
	if (data.no_padding) attributes.noPadding = String(data.no_padding);
	if (data.stretched_link) attributes.stretchedLink = String(data.stretched_link);
	if (data.disabled) attributes.disabled = String(data.disabled);
	if (data.hide_border) attributes.hideBorder = String(data.hide_border);
	if (data.tinted) attributes.tinted = String(data.tinted);
	if (data.orientation) attributes.orientation = String(data.orientation);
	const { image, image_alt, subtitle, title, description, link_url } = data;

	return (
		<sgds-thumbnail-card {...attributes}>
			{image && (
				<Image
					slot="thumbnail"
					alt={image_alt ?? 'Image alt not specified'}
					height={48}
					width={48}
					src={`${process.env.NEXT_PUBLIC_DIRECTUS_URL}/assets/${typeof image === 'string' ? image : image.id}`}
				></Image>
			)}
			{subtitle && <span slot="subtitle">{subtitle}</span>}
			{title && <span slot="title">{title}</span>}
			{description && <span>{description}</span>}
			{link_url &&
				(() => {
					const { link_label, link_size, link_variant } = data;
					const linkAttributes = getLinkAttributes(link_url);
					const isExternalLink = linkAttributes.target === '_blank';
					const sgdsLinkAttributes: Record<string, string> = {};
					if (link_size) sgdsLinkAttributes.size = link_size;
					if (link_variant) sgdsLinkAttributes.variant = link_variant;

					return (
						<sgds-link slot="link" {...sgdsLinkAttributes}>
							<Link href={link_url} {...linkAttributes}>
								{link_label && (
									<>
										{link_label}
										{!isExternalLink && <sgds-icon name="arrow-right"></sgds-icon>}
									</>
								)}
							</Link>
						</sgds-link>
					);
				})()}
		</sgds-thumbnail-card>
	);
}
