import type { NextConfig } from 'next';
import initializeBundleAnalyzer from '@next/bundle-analyzer';

const withBundleAnalyzer = initializeBundleAnalyzer({
	enabled: process.env.BUNDLE_ANALYZER_ENABLED === 'true',
});

const nextConfig: NextConfig = {
	output: 'standalone',
	webpack: (config) => {
		config.cache = false;

		return config;
	},
	images: {
		dangerouslyAllowSVG: true,
		remotePatterns: [
			{
				protocol: 'https',
				hostname: process.env.NEXT_PUBLIC_DIRECTUS_URL?.split('//')[1] || '',
				pathname: '/assets/**',
			},
			{
				protocol: 'https',
				hostname: '*.optical.gov.sg',
			},
			{
				protocol: 'http',
				hostname: 'localhost',
				port: '8055',
				pathname: '/assets/**',
			},
		],
	},
	env: {
		DIRECTUS_PUBLIC_TOKEN: process.env.DIRECTUS_PUBLIC_TOKEN,
		DRAFT_MODE_SECRET: process.env.DRAFT_MODE_SECRET,
		OPTICAL_WEB_COMPONENTS_URL: process.env.OPTICAL_WEB_COMPONENTS_URL,
	},
	async headers() {
		return [
			// IMPORTANT: Caches assets for 1 year
			// ⚠️ REQUIRES fingerprinted filenames (e.g., bootstrap-<versonnumber>.css, sgds-<yymmdd>.js) to bust cache on updates
			// Result without fingerprinting: browsers will serve stale assets until cache expires (1 year)
			// Source pattern: Must match folder structure in /public directorys
			{
				source: '/(fonts|icons|images|logos)/:path*',
				headers: [
					{
						key: 'Cache-Control',
						value: 'public, max-age=31536000',
					},
				],
			},
		];
	},
};

export default withBundleAnalyzer(nextConfig);
