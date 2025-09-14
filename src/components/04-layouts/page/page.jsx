'use client';

// IMPORTS
import 'components/04-layouts/page/page.scss';
import { usePathname } from 'next/navigation';
import Header from 'components/03-organisms/header/header.jsx';

// COMPONENT
const Component = ({ className, children}) => {

	// GET PATHNAME
	const pathname = usePathname();

	// RENDER
	return (
		<html>
				<body className="layout">
					{ pathname !== '/sign-in' && pathname !== '/sign-up' && pathname !== '/reset-password' && pathname !== '/verify-email' && <Header /> }
					<div>{ children }</div>
				</body>
		</html>
	);

};

// EXPORTS
export default Component;