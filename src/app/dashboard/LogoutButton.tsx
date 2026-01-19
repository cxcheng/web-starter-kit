'use client';

import { Button } from '@/components/ui/button';

const LogoutButton = () => {
	return (
		<Button
			onClick={async () => {
				await fetch('/api/auth/logout', { method: 'POST' });
				window.location.reload();
			}}
		>
			Logout
		</Button>
	);
};

export default LogoutButton;
