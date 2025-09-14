import { connectDB } from "@/config/db-config";
import { NextRequest, NextResponse } from "next/server";
import User from '@/models/user-model';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

connectDB();

export async function POST(req, res) {
	try {

		const reqBody = await req.json();

		// CHECK IF USER EXISTS
		const user = await User.findOne({ email: reqBody.email });
		if (!user) throw new Error('User does not exist'); 
		
		// CHECK IF PASSWORD IS CORRECT
		const passwordIsCorrect = await bcrypt.compare(
			reqBody.password, 
			user.password
		);
		if (!passwordIsCorrect) throw new Error('Invalid credentials');

		// CHECK IF USER IS VERIFIED
		if (!user.emailIsVerified) {
			throw new Error('email is not verified');	
		};

		// GENERATE TOKEN
		const dataToEncrypt = {
			_id: user._id,
			name: user.name,
			email: user.email,
		};

		// SIGN TOKEN
		const token = jwt.sign(dataToEncrypt, process.env.JWT_SECRET, {
			expiresIn: '1d',
		});

		// SEND RESPONSE
		const response = NextResponse.json({ 
			message: 'User login successfully', 
			success: true,
		 });


	// SET COOKIES
	response.cookies.set('token', token, {
		httpOnly: true,
		path: '/'
	});

	return response;

	} catch (error) {
		return NextResponse.json({ message: error.message }, { status: 500 });
	};


};

