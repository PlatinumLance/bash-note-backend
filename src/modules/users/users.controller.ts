import {signUp as signUpService} from "./users.service";
import {type Request, type Response} from "express";

async function signUp(req: Request, res: Response) {
	const user = await signUpService(req.body);

	if (user) {
		res.status(201).json({
			"message": "User created successfully!",
			"data": user
		});
	}
}

export {signUp};