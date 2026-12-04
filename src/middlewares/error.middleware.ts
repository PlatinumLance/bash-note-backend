import type {Request, Response, NextFunction} from "express";

class AppError extends Error {
	statusCode: number;

	constructor(message: string, statusCode: number) {
		super(message);
		this.statusCode = statusCode;
	}
}

function handleErrors(err: Error, req: Request, res: Response, next: NextFunction) {
	if (res.headersSent) {
		return next(err);
	}

	if (err instanceof AppError) {
		return res.status(err.statusCode).json({
			"success": false,
			"type": err.name,
			"message": err.message
		});
	}
	return res.status(500).json(
		{
			"success": false,
			"type": "InternalServerError",
			"message": "Internal Server Error"
		}
	);
}

export {AppError, handleErrors};