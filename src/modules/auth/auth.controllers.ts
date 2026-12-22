import {signUp as signUpService, signIn as signInService} from "./auth.services";
import {type Request, type Response, NextFunction} from "express";
import {AppError} from "../../middlewares/error.middleware";
import {generateSession} from "./auth.sessions";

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

async function signOut(req: Request, res: Response, next: NextFunction) {
	req.session.destroy(err => {
		if (err) {
			return next(new AppError("Failed to destroy session", 500));
		}

		res.clearCookie("connect.sid", {path: "/"});
		return res.status(200).json({
			message: "Sign-out successfully"
		});
	});
}

export {signUp, signIn, signOut};