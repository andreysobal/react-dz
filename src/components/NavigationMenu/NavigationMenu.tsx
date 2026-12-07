import './NavigationMenu.css';
import type {ReactNode} from 'react';

export type IHeaderNavigationContent = {title: string, href: string, subComponent?: ReactNode}[]

function NavigationMenu({headerNavigationContent}: {headerNavigationContent: IHeaderNavigationContent}) {
	return (
		<div className="navigation-menu">{headerNavigationContent.map(({title, subComponent, href}) => {
			return (
				<a className={`navigation-menu__item ${title === headerNavigationContent[0].title && 'active'}`} key={title} href={href}>
					<p>{title}</p>
					{subComponent}
				</a>
			);
		})}</div>  
	);
}

export default NavigationMenu;