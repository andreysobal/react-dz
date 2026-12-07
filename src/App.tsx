import './App.css';
import SectionTitle from './components/SectionTitle/SectionTitle.tsx';
import SectionSubtitle from './components/SectionSubtitle/SectionSubtitle.tsx';
import SearchForm from './components/SearchForm/SearchForm.tsx';
import NavigationMenu from './components/NavigationMenu/NavigationMenu.tsx';
import Badge from './components/Badge/Badge.tsx';
import logoUrl from './assets/bookmark.svg';
import signInIcon from './assets/sign-in.svg';

import type {IHeaderNavigationContent} from './components/NavigationMenu/NavigationMenu.tsx';

const headerNavigationContent: IHeaderNavigationContent = [
	{
		title: 'Поиск фильмов',
		href: '#'
	},
	{
		title: 'Мои фильмы',
		href: '#',
		subComponent: <Badge outputValue='2'/>
	},
	{
		title: 'Войти',
		href: '#',
		subComponent: <img src={signInIcon} alt="Sign In Icon" width={24} height={24} />
	}
];

const sectionSearchContent = {
	title: 'Поиск',
	subtitle: 'Введите название фильма, сериала или мультфильма для поиска и добавления в избранное.',
	btnText: 'Искать'
};

function App() {
	return (
		<>
			<header className="page-header">
				<img src={logoUrl} alt="Логотип" width={40} height={40} />

				<NavigationMenu headerNavigationContent={headerNavigationContent} />
			</header>
			
			<main>
				<section className="page-section">
					<SectionTitle>{sectionSearchContent.title}</SectionTitle>
					<SectionSubtitle>{sectionSearchContent.subtitle}</SectionSubtitle>
					<SearchForm />
				</section>

				<section className="page-section">Film list</section>			
			</main>
		</>
	);
}

export default App;
