import { Link } from '@tanstack/react-router';
import './navbar.css';

export default function Navbar() {
	return (
		<header className='navbar-header'>
			<nav className='navbar-nav'>
				<a className='navbar-brand' href='/'>
					Brand
				</a>
				<Link to='/'>Home</Link>
			</nav>
		</header>
	);
}