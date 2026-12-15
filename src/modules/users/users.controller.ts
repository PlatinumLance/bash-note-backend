import {signUp as signUpService, signIn as signInService} from "./users.service";
import {type Request, type Response} from "express";
import session from "express-session";

async function signUp(req: Request, res: Response) {
    const user = await signUpService(req.body);

    if (user) {
        return res.status(201).json({
            "message": "User created successfully!",
            "data": user
        });
    }
}

declare module "express-session" {
    export interface SessionData {
        user: {
            userId: string
        };
    }
}

async function signIn(req: Request, res: Response) {
    const user = await signInService(req.body);

    req.session.regenerate(err => {
        if (err) {
            return res.status(500).json({
                message: "Failed to regenerate session"
            });
        }

        req.session.user = {
            userId: user.userId
        };

        req.session.save(err => {
            if (err) {
                return res.status(500).json({
                    message: "Failed to save session"
                });
            }
            return res.status(200).json({
                message: "Sign-in successfully!",
                data: user
            });
        })
    });
}

export {signUp, signIn};