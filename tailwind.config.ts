import type { Config } from 'tailwindcss';
import tailwindcssAnimate from 'tailwindcss-animate';
import typography from '@tailwindcss/typography';

const config: Config = {
	darkMode: 'class',
	content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}', './src/**/*.{js,ts,jsx,tsx}'],
	theme: {
		extend: {
			fontFamily: {
				heading: ['Lato', 'sans-serif'],
				sans: ['Lato', 'sans-serif'],
				code: ['Fira Mono', 'monospace'],
			},
			alignments: {
				left: 'text-left',
				center: 'text-center',
				right: 'text-right',
			},
			colors: {
				background: {
					DEFAULT: 'var(--background-color)',
					muted: 'var(--background-color-muted)',
					variant: 'var(--background-variant-color)',
				},
				foreground: 'var(--foreground-color)',
				primary: 'var(--accent-color-light)',
				input: 'var(--input-color)',
				secondary: 'var(--accent-color-dark)',
				accent: 'var(--accent-color)',
				soft: 'var(--accent-color-soft)',
				blue: {
					DEFAULT: '#172940',
				},
				gray: {
					DEFAULT: '#F5F8FB',
					muted: '#A5B0BD',
					dark: '#42566E',
				},
			},
			typography: {
				DEFAULT: {
					css: {
						color: 'var(--foreground-color)',
						textAlign: 'left',
						a: {
							color: 'var(--accent-color)',
							textDecoration: 'none',
							'&:hover': {
								textDecoration: 'underline',
							},
						},
						iframe: {
							borderRadius: '8px',
							margin: '1rem 0',
						},
						code: {
							fontFamily: 'Fira Mono',
							fontSize: 'clamp(0.875rem, 1rem, 1.125rem)',
							fontWeight: '400',
							lineHeight: '1.6',
							backgroundColor: 'var(--background-color-muted)',
							color: 'var(--foreground-color)',
							borderRadius: '4px',
							padding: '0.15rem 0.35rem',
							display: 'inline',
							'&::before': {
								content: 'none',
							},
							'&::after': {
								content: 'none',
							},
						},
						'p > code': {
							'&::before': {
								content: 'none',
							},
							'&::after': {
								content: 'none',
							},
						},
						pre: {
							fontFamily: 'Fira Mono',
							fontSize: 'clamp(0.9rem, 1.125rem, 1.25rem)',
							lineHeight: '1.6',
							backgroundColor: 'var(--background-color-muted)',
							color: 'var(--foreground-color)',
							borderRadius: '8px',
							padding: '1rem',
							overflowX: 'auto',
						},
						blockquote: {
							fontStyle: 'italic',
							borderLeft: '4px solid var(--accent-color)',
							paddingLeft: '1rem',
							textAlign: 'left',
						},
						ul: {
							listStyleType: 'disc',
							paddingLeft: '1.25rem',
							listStylePosition: 'inside',
						},
						ol: {
							listStyleType: 'decimal',
							paddingLeft: '1.25rem',
							listStylePosition: 'inside',
						},
						li: {
							marginBottom: '0.5rem',
							'& p': {
								display: 'inline',
								margin: '0',
							},
						},
					},
				},
				dark: {
					css: {
						color: 'var(--foreground-color)',
						a: {
							color: 'var(--accent-color)',
							textDecoration: 'none',
							'&:hover': {
								textDecoration: 'underline',
							},
						},
						blockquote: {
							borderLeftColor: 'var(--gray-700)',
						},
					},
				},
			},
		},
	},
	plugins: [tailwindcssAnimate, typography],
	safelist: ['grid-cols-1', 'sm:grid-cols-2', 'lg:grid-cols-3'],
};

export default config;
