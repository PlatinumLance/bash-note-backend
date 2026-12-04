import type {Request, Response, NextFunction} from "express";

class AppError extends Error {
	statusCode: number;
	name: string
	constructor(message: string, statusCode: number, name?: string) {
		super(message);
		this.statusCode = statusCode;
		this.name = "AppError"
	}
}

function handleErrors(err: Error, req: Request, res: Response, next: NextFunction) {
	if (res.headersSent) {
		return next(err);
	}

	if (err instanceof AppError) {
		console.error((err.stack));

		return res.status(err.statusCode).json({
			"success": false,
			"type": err.name,
			"message": err.message
		});
	}

	console.error((err.stack));
	return res.status(500).json(
		{
			"success": false,
			"type": "InternalServerError",
			"message": "Internal Server Error"
		}
	);
}

export {AppError, handleErrors};