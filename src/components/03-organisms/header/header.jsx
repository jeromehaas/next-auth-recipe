'use client';

// IMPORTS
import 'components/03-organisms/header/header.scss';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import axios from 'axios';

// COMPONENT
const Component = ( ) => {

	// BRING IN ROUTER
	const router = useRouter();

	// HANDLE SIGN-OUT
	const handleSignOut = async (event) => {

		// IGNORE DEFAULT BEHAVIOUR
		event.preventDefault();

		// SEND REQUEST
		await axios.post('/api/users/sign-out');

		// LOG SIMETHING
		router.push('/sign-in');

	};

	// RENDER
	return (
		<div className="header">
			<h1 className="header__title">Next Auth Recipe</h1>
			<Link className="header__link" href="/sign-in" onClick={ (event) => handleSignOut(event) }>Sign out</Link>
		</div>
	);

};

// EXPORTS
export default Component;