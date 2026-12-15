import bcrypt from "bcrypt";

async function hashPassword(password: string) {
    const saltRounds = 10;
    return await bcrypt.hash(password, saltRounds);
}

async function verifyPassword(password: string, hashedPassword: string) {
    return await bcrypt.compare(password, hashedPassword);
}

declare module "express-session" {
    export interface SessionData {
        user: {
            userId: string
        };
    }
}

export {hashPassword, verifyPassword};