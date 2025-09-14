// IMPORTS
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from 'lib/prisma.js';
import bcrypt from 'bcryptjs';
import { cookies } from 'next/headers';
import jwt from 'jsonwebtoken';

// POST
export async function POST (request) {

	// TRY-CATCH BLOCK
	try {

		// GET BODY
		const { email, password } = await request.json();

		// CHECK IF WE HAVE EMAIL AND PASSWORD
		if (!email) throw new Error('Email is not given.');
		if (!password) throw new Error('Password is not given.');

		// CHECK IF USER EXISTS
		const user = await prisma.user.findFirst({
			where: {
				email: email,
			}
		});
		if (!user) throw new Error('This user does not exist.');

		
		// CHECK THE PASSWORD
		const passwordIsCorrect = await bcrypt.compare(
			password, 
			user.password
		);
		if (!passwordIsCorrect) throw new Error('The password is not correct.')
			
		// CHECK IF USER IS VERIFIED
		const userIsVerified = user.verified;
		// if (!userIsVerified) throw new Error('The user is not verified.');
		
		// CREATE TOKEN
		const token = jwt.sign({
			_id: user._id,
			email: user.email,
		}, process.env.JWT_SECRET, {
			expiresIn: '1d',
		});

		// SET TOKEN IN COOKIES
		cookies().set('token', token, {
			httpOnly: true,
			sameSite: 'strict',
			path: '/',
			expires: new Date(Date.now() + 1000 * 60 * 60)
		});

		// SEND RESPONE
		return NextResponse.json(
			{ message: 'The sign in was successfull!' }, 
			{ status: 200 },	
		);

	// HANDLE ERRORS
	} catch (error) {

		// SEND RESPONSE
		return NextResponse.json(
			{ message: error.message }, 
			{ status: 500 }
		);

	};

};
