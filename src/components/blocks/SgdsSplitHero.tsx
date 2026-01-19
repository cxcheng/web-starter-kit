import DirectusImage from '@/components/shared/DirectusImage';
import styles from '@/styles/sgds-split-hero.module.css';

interface SgdsSplitHeroProps {
	data: {
		id: string;
		header: string;
		text: string;
		image: string;
		image_position: 'left' | 'right';
		sgds_button?: {
			id: string;
			full_width?: boolean | null;
			variant?: 'primary' | 'danger' | 'outline' | 'ghost' | null;
			size?: 'sm' | 'md' | 'lg' | null;
			disabled?: boolean | null;
			href: string;
			label: string;
			left_icon?: string | null;
			right_icon?: string | null;
		};
	};
}

export default function SgdsSplitHero({ data }: SgdsSplitHeroProps) {
	const { header, text, image, image_position, sgds_button } = data;

	return (
		<div className={styles['split-hero']}>
			<div className={`${styles['image-container']} ${image_position === 'right' ? styles['image-right'] : ''}`}>
				{image && (
					<DirectusImage
						uuid={image}
						alt={data.header || 'Split Hero Image'}
						width={619}
						height={415}
						className={styles.image}
					/>
				)}
			</div>
			<div className={`${styles['content-container']} ${image_position === 'right' ? styles['content-left'] : ''}`}>
				<h2>{header}</h2>
				<p>{text}</p>
				{sgds_button && (
					<sgds-button
						variant={sgds_button.variant}
						size={sgds_button.size}
						fullWidth={sgds_button.full_width}
						disabled={sgds_button.disabled}
						href={sgds_button.href}
					>
						{sgds_button.left_icon && <sgds-icon slot="leftIcon" name={sgds_button.left_icon}></sgds-icon>}
						{sgds_button.label}
						{sgds_button.right_icon && <sgds-icon slot="leftIcon" name={sgds_button.right_icon}></sgds-icon>}
					</sgds-button>
				)}
			</div>
		</div>
	);
}
