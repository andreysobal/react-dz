import type { ReactEventHandler } from 'react';
import './Button.css';


function Button({onClick, children}: {children: string, onClick: ReactEventHandler<HTMLButtonElement>}) {
	return (
		<button className="custom-button text-body-regular text-primary" onClick={onClick}>
			{ children }
		</button>
	);
}

export default Button;