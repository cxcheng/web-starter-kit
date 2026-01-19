import { ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Metadata } from 'next';

/**
 * Combines class names dynamically with Tailwind merge.
 *
 * @param inputs - The class names to combine
 * @returns A single string with combined class names
 */
export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}

// Native debounce utility
export function debounce<T extends (...args: any[]) => void>(func: T, wait: number): (...args: Parameters<T>) => void {
	let timeout: ReturnType<typeof setTimeout> | null;

	return (...args: Parameters<T>) => {
		if (timeout) clearTimeout(timeout);
		timeout = setTimeout(() => func(...args), wait);
	};
}

/**
 * Checks if the given `url` is part of `.gov.sg`
 */
export function isGovSgUrl(url: string) {
	try {
		const parsed = new URL(url);

		return parsed.hostname.endsWith('.gov.sg');
	} catch {
		return false;
	}
}

/**
 * Get html attributes for links based on the given `url`
 */
export function getLinkAttributes(url: string) {
	const attributes: Record<string, any> = {};

	const isExternalLink = url.match(/^(https?:\/\/)/);
	if (isExternalLink) attributes.target = '_blank';

	const relValues = [];
	if (isExternalLink) relValues.push('noopener');
	if (isExternalLink && !isGovSgUrl(url)) relValues.push('noreferrer');
	const rel = relValues.join(' ');
	if (rel) attributes.rel = rel;

	return attributes;
}
