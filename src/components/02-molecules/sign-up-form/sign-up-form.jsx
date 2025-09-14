'use client';

// IMPORTS
import 'components/02-molecules/sign-in-form/sign-in-form.scss';
import Form from 'components/04-layouts/form/form.jsx';
import Input from 'components/01-atoms/input/input.jsx';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';

// COMPONENT
const Component = () => {

	// BRING IN ROUTER
	const router = useRouter();

	// SETUP STATE FOR FORM
	const [form, setForm] = useState({
		fields: {
			email: '', 
			password: '',
		}, 
		hasError: false,
		isDisabled: true, 
	});

	// HANDLE SIGN-UP
	const handleSignUp = async (event) => {

		// TRY-CATCH BLOCK
		try {

		// IGNORE DEFAULT BEHAVIOUR
		event.preventDefault();

		// SEND REQUEST
		await axios.post('/api/users/sign-up', {
			email: form.fields.email,
			password: form.fields.password,
		});

		// SHOW SUCCESS TOAST
		toast.success('User has been created');

		// RESIRECT TO SIGN-IN PAGE
		router.push('/sign-in');

		// HANDLE ERRORS
		} catch (error) {
			toast.error(error.response.data.message);
		};

	};

	// HANDLE FIELD CHANGE
	const handleFieldChange = (event, field) => {
		setForm({ 
			...form, fields: { 
				...form.fields, [field]: event.target.value 
			},
		});
	};

	// UPDATE FORM STATE
	useEffect(() => { 

		// DISABLE FORM IF ONE OF THE FILEDS IS EMPTY
			setForm((form) => ({
				...form, 
				isDisabled: form.fields.email ===  '' || form.fields.password === '' ? true : false,
			}));

	// CHECK FOR FORM-FIELDS
	}, [form.fields]);

	// ACTIONS
	const actions = [
		{ id: 'sign-up', label: 'Sign up', function: handleSignUp, color: 'blue', isDisabled: form.isDisabled }, 
	];

	// RENDER
	return (
		<Form className="sign-up-form" title="Sign up" actions={ actions } >
			<Input className="sign-up-form__input" label="Email" type="email" placeholder="" value={ form.fields.email } onChange={ (event) => handleFieldChange(event, 'email') } />
			<Input className="sign-up-form__input" label="Password" type="password" placeholder="" value={ form.fields.password } onChange={ (event) => handleFieldChange(event, 'password') } />
			<p className="sign-up-form__text">Have already an account? <Link className="sign-in-form__link" href="/sign-in">Sign in</Link></p>
		</Form>
	);

};

// EXPORTS
export default Component;
