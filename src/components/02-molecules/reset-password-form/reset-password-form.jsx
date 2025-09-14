'use client';

// IMPORTS
import 'components/02-molecules/reset-password-form/reset-password-form.scss';
import Form from 'components/04-layouts/form/form.jsx';
import Input from 'components/01-atoms/input/input.jsx';
import Link from 'next/link';

// COMPONENT
const Component = () => {

	const login = (event) => {
		event.preventDefault();
		console.log('login');
	};

	const logout = (event) => {
		event.preventDefault();
		console.log('logout');
	};

	const actions = [
		{ id: 'login', label: 'Login', function: login, color: 'blue' }, 
	];

	// RENDER
	return (
		<Form className="reset-password-form" title="Reset password" actions={ actions } >
			<Input className="reset-password-form__input" label="Email" type="email" placeholder="" />
			<p className="reset-password-form__text">Remember your password? <Link className="reset-password-form__link" href="/sign-in">Sign in</Link></p>
		</Form>
	);

};

// EXPORTS
export default Component;
