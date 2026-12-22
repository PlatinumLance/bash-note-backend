import {signUp as signUpService, signIn as signInService} from "./auth.services";
import {type Request, type Response} from "express";
import {generateSession, destroySession} from "./auth.sessions";

async function signUp(req: Request, res: Response) {
	const user = await signUpService(req.body);

	await generateSession(req, user);

	return res.status(201).json({
		"message": "User created successfully!",
		"data": user
	});
}

async function signIn(req: Request, res: Response) {
	const user = await signInService(req.body);

	await generateSession(req, user);

	return res.status(200).json({
		message: "Sign-in successfully!",
		data: user
	});
}

async function signOut(req: Request, res: Response) {
	await destroySession(req, res);
	return res.status(200).json({
		message: "Sign-out successfully"
	});
}

export {signUp, signIn, signOut};