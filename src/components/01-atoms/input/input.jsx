'use client';

// IMPORTS
import 'components/01-atoms/input/input.scss';
import { useState, useEffect } from 'react';

// COMPONENTS
const Component = ({ className, label, type, placeholder, error, onChange, value }) => {

	// SETUP STATE
	const [isClient, setIsClient] = useState(false);

	// UPDATE CLIENT
	useEffect(() => {
		setIsClient(true);
	}, []);

	// RENDER
	return (
		<div className={`${ className } input`}>
			<label className="input__label" htmlFor="">{ label }</label>
			{ isClient ? (
				<input className="input__field" type={ type } placeholder={ placeholder } value={ value } onChange={ onChange } /> 
			) : (
				<div className="input__fake-field" />
			)}
			{ error && 	<div className="input__error">
				<p className="input__error-text">An error occured</p>
			</div> }
		</div>
	);

};

// EXPORTS
export default Component;