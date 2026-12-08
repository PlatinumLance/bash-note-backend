import {prisma} from "../../database/prisma";
import {CreateUserRepositoryInput} from "./user.types";
import {AppError} from "../../middlewares/error.middleware";
import {Prisma} from "../../../generated/prisma/client";

async function createUser(user: CreateUserRepositoryInput) {
    try {
        return await prisma.user.create({
            data: {
                name: user.name,
                email: user.email,
                passwordHash: user.passwordHash
            },
            select: {userId: true, name: true, email: true, createdAt: true}
        });
    } catch (e) {
        if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002") {
            throw new AppError("Email already in use", 409);
        }
        throw e;
    }
}

export {createUser};