import type {Request, Response, NextFunction} from "express";
import {AppError} from "./error.middleware";

export function requireAuthentication(req: Request, res: Response, next: NextFunction) {
    if (!req.session.user || !req.session.user.userId) {
        return next(new AppError("Unauthorized access", 401));
    }

    next();
}