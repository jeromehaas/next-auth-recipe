// IMPORTS
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "lib/prisma.js";
import { cookies } from "next/headers";

// POST
export async function POST (request) {

	// TRY-CATCH BLOCK
	try {

	// DELETE TOKEN
	cookies().delete('token');

	// SEND RESPONSE
	return NextResponse.json(
		{ message: 'The sing out is successfull!' }, 
		{ status: 200 },
	);

	// HANDLE ERRORS
	} catch (error) {

		// SEND RESPONSE
		return NextResponse.json(
			{ message: 'showhow it failed'}, 
			{ status: 500 },
		);

	};

};
