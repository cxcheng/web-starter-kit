import LogoutButton from './LogoutButton';
import { cookies } from 'next/headers';

export default async function Dashboard() {
	const cookieStore = await cookies();
	const token = cookieStore.get('optical-access-token')?.value;
	const response = await fetch(`${process.env.NEXT_PUBLIC_DIRECTUS_URL}/users/me`, {
		headers: { Authorization: `Bearer ${token}` },
	});

	const body = await response.json();
	if (response.status !== 200) throw new Error(body.errors[0].message);

	const me = body.data;

	return (
		<div className="h-[500px] flex flex-col justify-center items-center gap-3">
			<div>Hello {me.first_name}!</div>
			<LogoutButton />
		</div>
	);
}
