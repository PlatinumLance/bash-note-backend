import {signUp as signUpService, signIn as signInService} from "./users.service";
import {type Request, type Response, NextFunction} from "express";
import session from "express-session";
import {AppError} from "../../middlewares/error.middleware";

async function signUp(req: Request, res: Response) {
	const user = await signUpService(req.body);

	return res.status(201).json({
		"message": "User created successfully!",
		"data": user
	});

}

declare module "express-session" {
	export interface SessionData {
		user: {
			userId: string
		};
	}
}

async function signIn(req: Request, res: Response, next: NextFunction) {
	const user = await signInService(req.body);

	req.session.regenerate(err => {
		if (err) {
			return next(new AppError("Failed to regenerate session", 500));
		}

		req.session.user = {
			userId: user.userId
		};

		req.session.save(err => {
			if (err) {
				return next(new AppError("Failed to save session", 500));
			}
			return res.status(200).json({
				message: "Sign-in successfully!",
				data: user
			});
		});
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