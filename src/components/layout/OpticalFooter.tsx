import Link from 'next/link';
import React from 'react';
import { getLinkAttributes } from '@/lib/utils';

export interface OpticalFooterProps {
	header: string;
	description?: string;
	links?: { id: string; label: string; url: string }[];
}

const OpticalFooter: React.FC<OpticalFooterProps> = ({ description, header, links = [] }) => {
	return (
		<section aria-label={`${header} About Us Footer`}>
			<optical-footer
				style={{ boxSizing: 'border-box', margin: 'auto', maxWidth: '1440px', padding: '48px 32px' }}
				description={description}
				header={header}
			>
				{links.map((link) => (
					<sgds-link slot="links" variant="light" key={link.id} suppressHydrationWarning={true}>
						<Link href={link.url} {...getLinkAttributes(link.url)} suppressHydrationWarning={true}>
							{link.label}
						</Link>
					</sgds-link>
				))}
			</optical-footer>
		</section>
	);
};

export default OpticalFooter;
