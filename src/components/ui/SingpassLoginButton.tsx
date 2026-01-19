import Image from 'next/image';
import Link from 'next/link';

const SingpassLoginButton = () => {
	return (
		<Link
			className="inline-flex items-center border-none rounded-[6px] py-3 px-[1em] cursor-pointer bg-[#F4333D] text-white no-underline font-bold text-base leading-6 whitespace-pre hover:bg-[#B0262D] hover:text-white active:bg-[#801E23]"
			href="/api/auth/login/singpass"
		>
			Log in with <Image src="/logos/singpass_white.svg" alt="Singpass" height={24} width={80} />
		</Link>
	);
};

export default SingpassLoginButton;
