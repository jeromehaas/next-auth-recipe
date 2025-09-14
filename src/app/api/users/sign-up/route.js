// IMPORTS
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from 'lib/prisma.js';
import bcrypt from 'bcryptjs';
import { cookies } from 'next/headers';
import jwt from 'jsonwebtoken';
import { sendVerificationEmail } from 'lib/messenger';

// POST
export async function POST (request) {

	// TRY-CATCH BLOCK
	try {

		// GET BODY
		const { email, password } = await request.json();

		// CHECK IF WE HAVE EMAIL AND PASSWORD
		if (!email) throw new Error('Email is not given.');
		if (!password) throw new Error('Password is not given.');

		// CHECK IF USER WITH THIS EMAIL EXISTS ALREADY
		const existingUser = await prisma.user.findFirst({
			where: {
				email: email
			}
		});
		if (existingUser) throw new Error('This user does already exist.');

		// HASH THE PASSWORD
		const salt = await bcrypt.genSalt(10);
		const hashedPassword = await bcrypt.hash(password, salt);

		// CREATE USER
		const user = await prisma.user.create({
			data: {
				email: email, 
				password: hashedPassword,
			},
		});

		console.log(user);

		// CREATE TOKEN
		const token = await bcrypt.hash(user.id.toString(), 10);

		// SAVE TOKEN
		await prisma.token.create({
			data: {
				token: token,
				userId: user.id,
			}
		});

		// SEND EMAIL
		sendVerificationEmail({
			user: {
				id: user.id,
				email: user.email,
			},
			token: await token,
		});

		// CREATE RESPONE
		return NextResponse.json(
			{ message: 'The user signed up successfully!' }, 
			{ status: 200 },	
		);

	// HANDLE ERRORS
	} catch (error) {

		console.log(error.message);
		console.log(error);

		// SEND RESPONSE
		return NextResponse.json(
			{ message: 'An error occured in the sign up process.'}, 
			{ status: 500 }
		);

	};

};
