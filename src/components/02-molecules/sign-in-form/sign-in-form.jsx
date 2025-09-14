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
			password: ''
		}, 
		hasError: false,
		isDisabled: true,
	});

	// HANDLE SIGN-IN
	const handleSignIn = async (event) => {

		// TRY-CATCH BLOCK
		try {

		// IGNORE DEFAULT BEHAVIOUR
		event.preventDefault();

		// SEND REQUEST
		await axios.post('/api/users/sign-in', {
			email: form.fields.email,
			password: form.fields.password,
		});
		
		// SHOW SUCCESS TOAST
		toast.success('Login was successfull');

		// REDIRECT TO PROFILE-PAGE
		router.push('/profile');

		// HANDLE ERRORS
		} catch (error) {

			// SHOW ERROR MESSAGE
			toast.error(error.response.data.message);

			// RESET PASSWORD
			setForm((form) => ({
				...form,
				fields: {
					...form.fields, password: ''
				},
			}));

		};

	};

	// HANDLE FIELD CHANGE
	const handleFieldChange = (event, field) => {

		// UPDATE INPUTS
		setForm((form) => ({ 
			...form, 
			fields: { 
				...form.fields, [field]: event.target.value 
			},
		}));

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
		{ id: 'sign-in', label: 'Sign in', function: handleSignIn, color: 'blue', isDisabled: form.isDisabled }, 
	];

	// RENDER
	return (
		<Form className="sign-in-form" title="Sign in" actions={ actions } >
			<Input className="sign-in-form__input" label="Email" type="email" placeholder="" value={ form.fields.email } onChange={ (event) => handleFieldChange(event, 'email')} />
			<Input className="sign-in-form__input" label="Password" type="password" placeholder="" value={ form.fields.password } onChange={ (event) => handleFieldChange(event, 'password')} />
			<p className="sign-in-form__text">Not a member yet? <Link className="sign-in-form__link" href="/sign-up">Sign up</Link></p>
			<p className="sign-in-form__text">Forgot your password? <Link className="sign-in-form__link" href="/reset-password">Reset Password</Link></p>
		</Form>
	);

};

// EXPORTS
export default Component;
