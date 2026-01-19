import type { BlockCustom, BlockCustomSlot, SgdsButton, SgdsCard } from '@/types/directus-schema';

const CUSTOM_BLOCK_FIELDS: (keyof BlockCustom)[] = ['id', 'name', 'attribute_values'];
const CUSTOM_BLOCK_SLOT_FIELDS: (keyof BlockCustomSlot)[] = ['id', 'collection', 'sort', 'slot_name'];
const SGDS_BUTTON_FIELDS: (keyof SgdsButton)[] = [
	'id',
	'full_width',
	'variant',
	'size',
	'disabled',
	'label',
	'href',
	'left_icon',
	'right_icon',
];
const SGDS_CARD_FIELDS: (keyof SgdsCard)[] = [
	'id',
	'variant',
	'no_padding',
	'image_position',
	'image_adjustment',
	'stretched_link',
	'disabled',
	'hide_border',
	'tinted',
	'orientation',
	'icon',
	'image',
	'image_alt',
	'subtitle',
	'title',
	'description',
	'link_url',
	'link_label',
	'link_size',
	'link_variant',
];

const getCustomBlockFields = (levels: number = 3): any => {
	if (levels < 1) return { block_custom: CUSTOM_BLOCK_FIELDS };

	return {
		block_custom: [
			...CUSTOM_BLOCK_FIELDS,
			'slots',
			{
				slots: [
					...CUSTOM_BLOCK_SLOT_FIELDS,
					'item',
					{
						item: getCustomBlockFields(levels - 1),
					},
				],
			},
		],
	};
};

export const getOpticalBlockFields = () => {
	return {
		...getCustomBlockFields(),
		block_searchsg_results: ['id', 'client_id'],
		block_sgds_cards: [
			'header',
			'subheader',
			'cards',
			'sgds_button',
			{
				sgds_button: SGDS_BUTTON_FIELDS,
			},
			{
				cards: [
					'id',
					'sort',
					'sgds_cards_id',
					{
						sgds_cards_id: [...SGDS_CARD_FIELDS, { image: ['id', 'height', 'width'] }],
					},
				],
			},
		],
		block_sgds_hero: [
			'id',
			'headline',
			'content_alignment',
			'image',
			'sgds_buttons',
			{
				sgds_buttons: [
					'id',
					'sort',
					'sgds_buttons_id',
					{
						sgds_buttons_id: [...SGDS_BUTTON_FIELDS],
					},
				],
			},
		],
		block_sgds_split_hero: [
			'id',
			'header',
			'text',
			'image',
			'image_position',
			'sgds_button',
			{
				sgds_button: SGDS_BUTTON_FIELDS,
			},
		],
		block_sgds_accordions: [
			'id',
			'header',
			'allow_multiple',
			'variant',
			'density',
			'sgds_accordion_items',
			{ sgds_accordion_items: ['id', 'header', 'content'] },
		],
	};
};
