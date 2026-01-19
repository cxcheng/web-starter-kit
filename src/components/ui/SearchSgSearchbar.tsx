'use client';

import Script from 'next/script';
import styles from '@/styles/searchsg.module.css';

interface SearchSgSearchbarProps {
	clientId: string;
}

const SearchSgSearchbar = ({ clientId }: SearchSgSearchbarProps) => {
	return (
		<>
			<Script
				id="searchsg-config"
				src={`https://api.search.gov.sg/v1/searchconfig.js?clientId=${clientId}`}
				defer
			></Script>
			<div id="searchsg-searchbar" className={styles['searchsg-searchbar']} suppressHydrationWarning={true} />
		</>
	);
};

export default SearchSgSearchbar;
