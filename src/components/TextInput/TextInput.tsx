import './TextInput.css';
import type { ReactEventHandler } from 'react';

//TODO: separate icon from main input, set it optional

function TextInput({onChange, text, placeholder }: {onChange: ReactEventHandler<HTMLInputElement>, text: string, placeholder: string }) {
	return (
		<input type='text' className='text-input' name='text-input' onChange={onChange} value={text} placeholder={placeholder} />
	);
}

export default TextInput;