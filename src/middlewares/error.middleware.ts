import type {Request, Response, NextFunction} from "express";

export type ErrorMessage = {
    field: string,
    message: string
}

class AppError extends Error {
    constructor(message: string, public statusCode: number, public errors?: ErrorMessage[]) {
        super(message);
    }
}

function handleErrors(err: Error, req: Request, res: Response, next: NextFunction) {
    if (res.headersSent) {
        return next(err);
    }

    console.error((err.stack));

    if (err instanceof AppError) {
        console.error((err.stack));

        return res.status(err.statusCode).json({
            "success": false,
            "type": "AppError",
            "message": err.message,
            "errors": err.errors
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