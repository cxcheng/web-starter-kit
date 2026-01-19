'use client';

import Link from 'next/link';
import { getLinkAttributes } from '@/lib/utils';

import type { SgdsCard } from '@/types/directus-schema';

interface SgdsIconCardProps {
	data: Partial<SgdsCard>;
}

export default function SgdsIconCard({ data }: SgdsIconCardProps) {
	const attributes: Record<string, string> = {};
	if (data.no_padding) attributes.noPadding = String(data.no_padding);
	if (data.stretched_link) attributes.stretchedLink = String(data.stretched_link);
	if (data.disabled) attributes.disabled = String(data.disabled);
	if (data.hide_border) attributes.hideBorder = String(data.hide_border);
	if (data.tinted) attributes.tinted = String(data.tinted);
	if (data.orientation) attributes.orientation = String(data.orientation);
	const { icon, subtitle, title, description, link_url } = data;

	return (
		<sgds-icon-card {...attributes}>
			{icon && <sgds-icon slot="icon" name={icon} size="3-xl"></sgds-icon>}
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
		</sgds-icon-card>
	);
}
