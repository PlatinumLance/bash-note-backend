import {Request, Response, NextFunction} from "express";
import {AppError} from "../../middlewares/error.middleware";
import {UserWithoutPassword} from "./auth.types";

declare module "express-session" {
	export interface SessionData {
		user: {
			userId: string
		};
	}
}

export function generateSession(req: Request, user: UserWithoutPassword): Promise<void> {
	return new Promise((resolve, reject) => {
		req.session.regenerate(function (err) {
			if (err) {
				return reject(new AppError("Failed to regenerate session", 500));
			}

			req.session.user = {
				userId: user.userId
			};

			req.session.save(function (err) {
				if (err) {
					return reject(new AppError("Failed to save session", 500));
				}
				resolve();
			});
		});
	});
}