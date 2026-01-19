import styles from '@/styles/sgds-accordion.module.css';
import Container from '@/components/ui/container';

interface SgdsAccordionProps {
	data: {
		id: string;
		header?: string;
		variant: 'default' | 'border';
		density: 'default' | 'compact';
		sgds_accordion_items: Array<{
			id: string;
			header: string;
			content: string;
		}>;
	};
}

export default function SgdsAccordion({ data }: SgdsAccordionProps) {
	const { id, header, variant, density, sgds_accordion_items } = data;

	return (
		<Container>
			<div className="sgds-grid">
				<div className={`sgds-col-4 sgds-col-sm-8 sgds-col-md-4 ${styles['header-container']}`} data-variant={variant}>
					<h2>{header}</h2>
				</div>
				<div className="sgds-col-4 sgds-col-sm-8 sgds-col-md-8">
					<sgds-accordion variant={variant} density={density}>
						{sgds_accordion_items.length > 0 &&
							sgds_accordion_items.map((item) => (
								<sgds-accordion-item key={item.id}>
									<div slot="header">{item.header}</div>
									<div slot="content">{item.content}</div>
								</sgds-accordion-item>
							))}
					</sgds-accordion>
				</div>
			</div>
		</Container>
	);
}
