'use client';

import { getLinkAttributes } from '@/lib/utils';

import type { SgdsButton } from '@/types/directus-schema';

interface SgdsButtonProps {
	data: Partial<SgdsButton>;
}

export default function SgdsButton({ data }: SgdsButtonProps) {
	if (!data.href) return <>Error: Expected sgds_button.href to be defined.</>;

	const attributes: Record<string, string> = {};
	if (data.full_width) attributes.fullWidth = String(data.full_width);
	if (data.variant) attributes.variant = data.variant;
	if (data.size) attributes.size = data.size;
	if (data.disabled) attributes.disabled = String(data.disabled);
	if (data.href) attributes.href = data.href;
	const { label, left_icon, right_icon } = data;

	return (
		<sgds-button {...attributes} {...getLinkAttributes(data.href)}>
			{left_icon && <sgds-icon name={left_icon} slot="leftIcon"></sgds-icon>}
			{label}
			{right_icon && <sgds-icon name={right_icon} slot="rightIcon"></sgds-icon>}
		</sgds-button>
	);
}
