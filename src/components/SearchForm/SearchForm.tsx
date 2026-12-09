import './SearchForm.css';
import { useState, type ReactEventHandler } from 'react';
import Button from '../Button/Button';
import TextInput from '../TextInput/TextInput';
import searchIcon from '../../assets/search-icon.svg';

const buttonText = 'Искать';
const placeholder = 'Введите название';
//const searchIcon = '../../assets/search-icon.svg';

function SearchForm() {
	const [searchString, setSearchString] = useState('');

	const submitHandler: ReactEventHandler<HTMLFormElement> = (event) => {
		event.preventDefault();
		const formData = new FormData(event.currentTarget);
		const data = Object.fromEntries(formData.entries());
		
		console.log('Form submited ', data);
	};

	const btnClickHandler: ReactEventHandler<HTMLButtonElement> = (event) => {
		console.log('btn clicked: ', event.currentTarget);
	};

	const textChangeHandler: ReactEventHandler<HTMLInputElement> = (event) => {
		const newText = event.currentTarget.value;
		
		setSearchString(newText);
	};

	return (
		<form className="search-form" onSubmit={submitHandler}>
			<TextInput onChange={textChangeHandler} text={searchString} placeholder={placeholder} iconUrl={searchIcon} />

			<Button onClick={btnClickHandler}>{buttonText}</Button>
		</form>
	);
}

export default SearchForm;
