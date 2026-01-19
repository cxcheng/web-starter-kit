'use client';

import Image from 'next/image';
import Link from 'next/link';
import mainnavStyles from '@/styles/sgds-mainnav.module.css';
import SearchSgSearchbar from '@/components/ui/SearchSgSearchbar';
import searchsgStyles from '@/styles/searchsg.module.css';
import { forwardRef, useState } from 'react';
import { getLinkAttributes } from '@/lib/utils';
import { NavigationItem } from '@/types/directus-schema';
import { usePathname } from 'next/navigation';

interface NavigationBarProps {
	globals: any;
	navigation: any;
}

const NavigationBar = forwardRef<HTMLElement, NavigationBarProps>(({ navigation, globals }, ref) => {
	const pathName = usePathname();
	const [searchExpanded, setSearchExpanded] = useState(false);

	const directusURL = process.env.NEXT_PUBLIC_DIRECTUS_URL;
	const lightLogoUrl = globals?.logo
		? `${directusURL}/assets/${globals.logo}?cache-buster=${new Date()}`
		: '/images/logo.svg';
	const searchSgClientId = globals.searchsg_client_id;
	const imageStyles: Record<string, string> = {};
	if (globals.logo_vertical_offset) imageStyles['top'] = `${globals.logo_vertical_offset * -1}px`;

	return (
		<>
			<sgds-mainnav expand="lg" brandHref="/">
				<Image
					className={mainnavStyles['logo']}
					style={imageStyles}
					src={lightLogoUrl}
					alt="Logo"
					width={150}
					height={100}
					priority
					slot="brand"
					suppressHydrationWarning
				/>
				{navigation.items &&
					navigation.items.length > 0 &&
					navigation.items.map((item: Partial<NavigationItem>) => {
						let link: string = '';

						if (item.type === 'page') {
							if (!item.page) return <>Expected navigation.item.page to be expanded.</>;
							if (typeof item.page === 'string') return <>Expected navigation.item.page to be expanded.</>;
							link = item.page.permalink;
						}

						if (item.type === 'url') {
							if (!item.url) return <>Expected navigation.item.url to be expanded.</>;
							link = item.url;
						}

						if (link.length > 0) {
							const isCurrentPath = pathName === link;

							return (
								<sgds-mainnav-item expand="lg" active={isCurrentPath} aria-disabled="false" key={item.id}>
									<Link href={link} {...getLinkAttributes(link)} suppressHydrationWarning>
										{item.title}
									</Link>
								</sgds-mainnav-item>
							);
						}

						return (
							<sgds-mainnav-dropdown expand="lg" key={item.id}>
								<span slot="toggler">{item.title}</span>
								{(item.children ?? []).map((child: any) => {
									let link: string = '';

									if (child.type === 'page') {
										if (!child.page) return <>Expected navigation.item.page to be expanded.</>;
										if (typeof child.page === 'string') return <>Expected navigation.item.page to be expanded.</>;
										link = child.page.permalink;
									}

									if (child.type === 'url') {
										if (!child.url) return <>Expected navigation.item.url to be expanded.</>;
										link = child.url;
									}

									return (
										<sgds-dropdown-item role="menuitem" aria-disabled="false" key={child.id}>
											<Link href={link} {...getLinkAttributes(link)}>
												{child.title}
											</Link>
										</sgds-dropdown-item>
									);
								})}
							</sgds-mainnav-dropdown>
						);
					})}
				{searchSgClientId && (
					<sgds-icon-button
						slot="non-collapsible"
						variant="ghost"
						name="search"
						size="sm"
						onClick={() => setSearchExpanded((p) => !p)}
						aria-controls="searchsg-expansion"
						aria-expanded={searchExpanded}
						suppressHydrationWarning
					></sgds-icon-button>
				)}
			</sgds-mainnav>
			{searchSgClientId && (
				<div
					id="searchsg-expansion"
					className={searchsgStyles['searchsg-expansion']}
					aria-hidden={!searchExpanded}
					role="region"
				>
					<div className={searchsgStyles['searchsg-drawer']}>
						<SearchSgSearchbar clientId={searchSgClientId} />
					</div>
				</div>
			)}
		</>
	);
});

NavigationBar.displayName = 'NavigationBar';

export default NavigationBar;
