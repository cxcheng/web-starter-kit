import RichText from '@/components/blocks/RichText';
import SgdsHero from '@/components/blocks/SgdsHero';
import SgdsCards from '@/components/blocks/SgdsCards';
import SearchSgResults from '@/components/blocks/SearchSgResults';
import SgdsSplitHero from '@/components/blocks/SgdsSplitHero';
import SgdsAccordion from '@/components/blocks/SgdsAccordion';

// Additional imports for optical components
import { getOpticalComponents } from './optical/BaseBlock';

interface BaseBlockProps {
	block: {
		collection: string;
		item: any;
		id: string;
	};
}

const BaseBlock = ({ block }: BaseBlockProps) => {
	const components: Record<string, React.ElementType> = {
		block_richtext: RichText,
		block_searchsg_results: SearchSgResults,
		block_sgds_cards: SgdsCards,
		block_sgds_hero: SgdsHero,
		block_sgds_split_hero: SgdsSplitHero,
		block_sgds_accordions: SgdsAccordion,
		...getOpticalComponents(),
	};

	const Component = components[block.collection];

	if (!Component) {
		return null;
	}
	const itemId = block.item?.id;

	return <Component data={block.item} blockId={block.id} itemId={itemId} />;
};

export default BaseBlock;
