import Container from '@/components/ui/container';
import Script from 'next/script';
import { BlockCustom, BlockCustomSlot } from '@/types/directus-schema';
import { setAttr } from '@directus/visual-editing';

interface CustomProps {
	data: BlockCustom;
	className?: string;
}

const objectToAttributes = (values: Record<string, string>): string => {
	const attributes = [`key="${JSON.stringify(values).length}"`];
	Object.keys(values).map((key) => {
		let v = values[key];
		if (typeof v == 'object') {
			v = JSON.stringify(v);
		}
		attributes.push(`${key}="${v.replaceAll('"', '&quot;')}"`);
	});

	return attributes.join(' ');
};

const getWebComponent = (block: BlockCustom): { html: string; scripts: string[] } => {
	const { attribute_values, name, slots } = block;
	let childrenHtml: string = '';
	let allScripts: string[] = [`${process.env.OPTICAL_WEB_COMPONENTS_URL}/optical/components/${block.name}.js`];
	if (slots) {
		(slots as BlockCustomSlot[]).forEach((slot) => {
			const innerBlock = slot.item as BlockCustom;
			if (slot.slot_name) innerBlock.attribute_values.slot = slot.slot_name;
			const { html, scripts } = getWebComponent(innerBlock);
			childrenHtml = childrenHtml + html;
			allScripts = allScripts.concat(scripts);
		});
	}

	return {
		html: `<${name} ${objectToAttributes(attribute_values)}>${childrenHtml}</${name}>`,
		scripts: allScripts,
	};
};

const Custom = ({ data }: CustomProps) => {
	const { html, scripts } = getWebComponent(data);

	return (
		<Container>
			{scripts.map((script, index) => (
				<Script key={index} src={script} />
			))}

			<div
				data-directus={setAttr({
					collection: 'block_custom',
					item: data.id,
					fields: ['attribute_values', 'slots'],
					mode: 'popover',
				})}
				dangerouslySetInnerHTML={{ __html: html }}
			></div>
		</Container>
	);
};

export default Custom;
