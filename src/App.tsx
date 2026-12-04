
import './App.css';
import SectionTitle from './components/SectionTitle/SectionTitle.tsx';
import SectionSubtitle from './components/SectionSubtitle/SectionSubtitle.tsx';
import { SearchForm } from './components/SearchForm/SearchForm.tsx';

// TODO: add header menu

function App() {
	const headerContent = {
		title: 'Поиск',
		subtitle: 'Введите название фильма, сериала или мультфильма для поиска и добавления в избранное.',
		btnText: 'Искать'
	};

	return (
		<>
			<header className="page-header">Header</header>
			
			<main>
				<section className="page-section">
					<SectionTitle>{headerContent.title}</SectionTitle>
					<SectionSubtitle>{headerContent.subtitle}</SectionSubtitle>
					<SearchForm />
				</section>

				<section className="page-section">Film list</section>			
			</main>
		</>
	);
}

export default App;
