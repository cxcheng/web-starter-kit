import Script from 'next/script';

interface SearchSgResultsProps {
	data: {
		id: string;
		client_id: string;
	};
}

export default function SearchSgResults({ data }: SearchSgResultsProps) {
	const { client_id } = data;

	return (
		<section>
			<Script
				id="searchsg-config"
				src={`https://api.search.gov.sg/v1/searchconfig.js?clientId=${client_id}&page=result`}
				defer
			/>
			<div id="searchsg-result-container" style={{ minHeight: '100vh' }} suppressHydrationWarning={true} />
		</section>
	);
}
