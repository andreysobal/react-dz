import './TextInput.css';
import type { ReactEventHandler } from 'react';
import clsx from 'clsx';

//TODO: separate icon from main input, set it optional

function TextInput({onChange, text, placeholder, iconUrl }: {onChange: ReactEventHandler<HTMLInputElement>, text: string, placeholder: string, iconUrl?: string }) {
	return (
		<input
			type='text' 
			className={clsx('text-input', {'text-input__icon': !!iconUrl})} 
			name='text-input' 
			onChange={onChange} 
			value={text} 
			placeholder={placeholder}
			style={iconUrl ? { backgroundImage: `url(${JSON.stringify(iconUrl)})` } : undefined}
		/>
	);
}

export default TextInput;