// IMPORTS
import 'components/04-layouts/form/form.scss';

// COMPONENT
const Component = ({ children, title, actions, isDisabled  }) => {

	return (
		<form className="form">
			<div className="form__header">
				<h3 className="form__header-title">{ title }</h3>
			</div>
			<div className="form__body">
				{ children }
			</div>
			<div className="form__actions">
				{ actions.map((action) => (
					<button className={`form__actions-button button ${ action.isDisabled ? 'button--disabled' : '' }`} onClick={ (event) => action.function(event) } type="submit" key={ action.label }>{ action.label }</button>
				)) }
			</div>
		</form>
	);
	
};

export default Component;