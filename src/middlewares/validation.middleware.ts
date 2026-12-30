import {type ZodType} from "zod";
import type {Request, Response, NextFunction} from "express";
import {AppError} from "./error.middleware";
import type {ErrorMessage} from "./error.middleware";

export function validateInputs(schema: ZodType) {
    return function (req: Request, res: Response, next: NextFunction) {
        const result = schema.safeParse(req.body);

        if (!result.success) {
            const issues: ErrorMessage[] = result.error.issues.map((issue) => ({
                field: issue.path.join("."),
                message: issue.message
            }));

            console.log("Validation issue:", result.error);

            throw new AppError("Validation errors", 400, issues);
        }

        req.body = result.data;

        next();
    };
}