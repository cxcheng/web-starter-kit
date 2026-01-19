import Container from '@/components/ui/container';
import SgdsButton from '@/components/ui/SgdsButton';
import SgdsCard from '@/components/ui/SgdsCard';
import SgdsIconCard from '@/components/ui/SgdsIconCard';
import SgdsImageCard from '@/components/ui/SgdsImageCard';
import SgdsThumbnailCard from '@/components/ui/SgdsThumbnailCard';
import styles from '@/styles/sgds-cards.module.css';

import type { BlockSgdsCard } from '@/types/directus-schema';

interface SgdsCardsProps {
	data: Partial<BlockSgdsCard>;
}

export default function SgdsCards({ data }: SgdsCardsProps) {
	return (
		<Container>
			{/* TODO: H1 determines width of span, h5 follows width of span. Min width of span should be 500px. */}
			{(data.header || data.subheader) && (
				<div className={styles['header']}>
					{data.header && <h1>{data.header}</h1>}
					{data.subheader && <h5>{data.subheader}</h5>}
				</div>
			)}

			{data.cards && (
				<div className={styles['sgds-grid']}>
					{data.cards?.map((block_card) => {
						if (typeof block_card === 'string') return <>Error: Expected cards to be expanded.</>;
						if (!block_card.sgds_cards_id) return <>Error: Expected cards.sgds_cards_id to be expanded.</>;
						if (typeof block_card.sgds_cards_id === 'string')
							return <>Error: Expected cards.sgds_cards_id to be expanded.</>;
						const card = block_card.sgds_cards_id;

						return (
							<div className="sgds-col-4" key={card.id}>
								{card.variant === 'default' && <SgdsCard data={card} />}
								{card.variant === 'icon' && <SgdsIconCard data={card} />}
								{card.variant === 'image' && <SgdsImageCard data={card} />}
								{card.variant === 'thumbnail' && <SgdsThumbnailCard data={card} />}
							</div>
						);
					})}
				</div>
			)}

			{data.sgds_button &&
				(() => {
					if (typeof data.sgds_button === 'string') return <>Error: Expected sgds_button to be expanded.</>;

					return (
						<div className={styles['sgds-button-container']}>
							<SgdsButton data={data.sgds_button} />
						</div>
					);
				})()}
		</Container>
	);
}
