import styles from '@/styles/preview.module.css';

export interface PreviewWrapperProps {
	children: React.ReactNode;
	permalink: string;
}

const PreviewWrapper: React.FC<PreviewWrapperProps> = ({ children, permalink }) => {
	return (
		<>
			<div className={styles['preview-indicator-container']}>
				<span className={styles['preview-indicator']} role="status" aria-live="polite" aria-atomic="true">
					<span>
						You are viewing in <b className={styles['preview-indicator-label']}>Preview</b>.
					</span>
					<a
						className={styles['preview-indicator-action']}
						href={`/api/disable-draft?permalink=${encodeURIComponent(permalink)}`}
					>
						Exit
					</a>
				</span>
			</div>
			{children}
		</>
	);
};

export default PreviewWrapper;
