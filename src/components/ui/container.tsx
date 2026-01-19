import { PropsWithChildren } from 'react';

import styles from '@/styles/block.module.css';

type SemanticElement = 'div' | 'section' | 'main' | 'article' | 'aside' | 'nav' | 'header' | 'footer' | 'form';

interface ContainerProps extends PropsWithChildren {
	className?: string;
	as?: SemanticElement;
	role?: string;
}

const Container = ({ children = null, className = '', as: Component = 'div', role }: ContainerProps) => {
	if (!children) return null;

	return (
		<Component className={`sgds-container ${styles['block']}`} role={role}>
			{children}
		</Component>
	);
};

export default Container;
