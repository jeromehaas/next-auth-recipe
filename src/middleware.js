// IMPORTS
import { NextResponse } from "next/server";
import { prisma } from "lib/prisma";

// MIDDLEWARE
export default middleware = async (request) => {

	const { next, redirect } = NextResponse;

	// DEFINE AUTH-PAGES
	const authPages = ['/sign-in', '/sign-up', '/reset-password', '/verify-email'];

	// GET TOKEN AND PATH FROM REQUEST
	const token = request.cookies.get('token')?.value
	const pathname = request.nextUrl.pathname;

	// PASS FOR AUTH-PAGES
	if (authPages.includes(pathname)) {
		return next();
	};

	// IF TOKEN IS NOT PRESENT, REDIRECT TO LOGIN PAGE
	if (!token) {
		return redirect(new URL('/sign-in', request.nextUrl));
	}

	// FOR EVERY OTHER SCENARIO LET PASS
	return next();

};

export const config = {
  matcher: ['/', '/login', '/register', '/verify-email', '/reset-password', '/profile'],
};

