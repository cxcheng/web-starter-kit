import '@/styles/globals.css';
import { ReactNode, Suspense } from 'react';
import { Metadata } from 'next';

import { fetchSiteData } from '@/lib/directus/fetchers';
import { getDirectusAssetURL } from '@/lib/directus/directus-utils';

import { Lato } from 'next/font/google';
import Script from 'next/script';
import parse from 'html-react-parser';

import NavigationBar from '@/components/layout/NavigationBar';
import OpticalAttributions from '@/components/layout/OpticalAttributions';
import OpticalFooter from '@/components/layout/OpticalFooter';
import SgdsMasthead from '@/components/layout/SgdsMasthead';

const lato = Lato({
	subsets: ['latin'],
	weight: ['100', '300', '400', '700', '900'],
	style: ['italic', 'normal'],
	fallback: ['system-ui', 'sans-serif'],
});

export async function generateMetadata(): Promise<Metadata> {
	const { globals } = await fetchSiteData();

	const siteTitle = globals?.title || 'Simple CMS';
	const siteDescription = globals?.description || 'A starter CMS template powered by Next.js and Directus.';
	const faviconURL = globals?.favicon ? getDirectusAssetURL(globals.favicon) : '/favicon.ico';

	return {
		title: {
			default: siteTitle,
			template: `%s | ${siteTitle}`,
		},
		description: siteDescription,
		icons: {
			icon: faviconURL,
		},
	};
}

export default async function RootLayout({ children }: { children: ReactNode }) {
	const { globals, headerNavigation, footerNavigation } = await fetchSiteData();
	const accentColor = globals?.accent_color || '#6644ff';

	const links = footerNavigation.items?.map((item) => {
		let url: string = '/';
		if (item.type === 'url') url = item.url ?? '/';
		if (item.type === 'page') url = item.page?.permalink ?? '/';

		return { id: item.id, label: item.title, url };
	});

	return (
		<html lang="en" className={lato.className}>
			<head>
				<link rel="preconnect" href="https://cdn.jsdelivr.net" />
				<link rel="preconnect" href="https://assets.app.optical.gov.sg" />
				<script
					type="importmap"
					dangerouslySetInnerHTML={{
						__html: JSON.stringify({
							imports: {
								lit: 'https://cdn.jsdelivr.net/gh/lit/dist@3/core/lit-core.min.js',
							},
						}),
					}}
				/>
				{globals.optical_meta_head && parse(globals.optical_meta_head, { trim: true })}
				<Script src="https://cdn.jsdelivr.net/npm/@govtechsg/sgds-web-component@3.3.3-rc.2" />
				<link
					href="https://cdn.jsdelivr.net/npm/@govtechsg/sgds-web-component@3.3.3-rc.2/themes/day.css"
					rel="stylesheet"
					type="text/css"
				/>
				<link
					href="https://cdn.jsdelivr.net/npm/@govtechsg/sgds-web-component@3.3.3-rc.2/css/sgds.css"
					rel="stylesheet"
					type="text/css"
				/>
			</head>
			<body>
				<header>
					<SgdsMasthead />
					{globals.optical_meta_body && parse(globals.optical_meta_body, { trim: true })}
					<Suspense>
						<NavigationBar globals={globals} navigation={headerNavigation} />
					</Suspense>
				</header>

				<main>{children}</main>

				<footer style={{ backgroundColor: '#242424' }}>
					<Script
						type="module"
						src="https://assets.app.optical.gov.sg/@optical/blocks/optical-footer.js"
						strategy="beforeInteractive"
						crossOrigin="anonymous"
					/>
					<OpticalFooter
						header={globals.title || 'Optical'}
						description={globals.description ?? undefined}
						links={links}
					/>
					<div style={{ border: '0.5px solid #868686' }} />
					<Script
						type="module"
						src="https://assets.app.optical.gov.sg/@optical/blocks/optical-attributions.js"
						strategy="beforeInteractive"
						crossOrigin="anonymous"
					/>
					<OpticalAttributions />
				</footer>
			</body>
		</html>
	);
}
