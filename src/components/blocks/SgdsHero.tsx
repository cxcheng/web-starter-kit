import { getDirectusAssetURL } from '@/lib/directus/directus-utils';
import SgdsButton from '@/components/ui/SgdsButton';
import styles from '@/styles/sgds-hero.module.css';

interface SgdsHeroProps {
	data: {
		id: string;
		headline: string;
		content_alignment: 'left' | 'right';
		image: string;
		sgds_buttons?: Array<{
			id: string;
			sgds_buttons_id?: {
				full_width?: boolean | null;
				variant?: 'primary' | 'danger' | 'outline' | 'ghost' | null;
				size?: 'sm' | 'md' | 'lg' | null;
				disabled?: boolean | null;
				href: string;
				label: string;
				left_icon?: string | null;
				right_icon?: string | null;
			};
		}>;
	};
}

export default function SgdsHero({ data }: SgdsHeroProps) {
	const { headline, content_alignment, image, sgds_buttons } = data;

	return (
		<div
			className={styles['sgds-hero']}
			style={{
				backgroundImage: image !== '' ? `url(${getDirectusAssetURL(image)})` : 'none',
			}}
		>
			<div className={`${styles.container} ${content_alignment === 'right' ? styles.right : ''}`}>
				<div className="sgds-container">
					<div className={`${styles.content} ${content_alignment === 'right' ? styles.right : ''}`}>
						<h1 className={styles.headline}>{headline}</h1>
						{sgds_buttons && sgds_buttons.length > 0 && (
							<div className={styles['button-group']}>
								{sgds_buttons.map((button) => {
									if (typeof button.sgds_buttons_id === 'string')
										return <>Error: Expected sgds_button to be expanded.</>;
									if (!button.sgds_buttons_id) return;

									return <SgdsButton key={button.id} data={button.sgds_buttons_id} />;
								})}
							</div>
						)}
					</div>
				</div>
			</div>
		</div>
	);
}
