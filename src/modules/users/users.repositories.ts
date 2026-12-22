import {prisma} from "../../database/prisma";
import {CreateUserRepositoryInput, UserSignIn} from "./users.types";
import {AppError} from "../../middlewares/error.middleware";
import {Prisma} from "../../../generated/prisma/client";
import {normaliseUsernameDisplay, normaliseIdentifier} from "./users.utils";

async function createUser(user: CreateUserRepositoryInput) {
    try {
        return await prisma.user.create({
            data: {
                name: user.name ?? null,
                email: normaliseIdentifier(user.email!) ?? null,
                username: normaliseIdentifier(user.username!) ?? null,
                usernameDisplay: normaliseUsernameDisplay(user.username!) ?? null,
                passwordHash: user.passwordHash
            },
            select: {userId: true, username: true, name: true, email: true, createdAt: true}
        });
    } catch (e) {
        if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002") {
            console.log("Create user error", e.meta);
            const target = (e.meta?.target as string[]) || [];
            const field = target.includes("username") ? "Username" : "Email";
            throw new AppError(`${field} already in use`, 409);
        }
        throw e;
    }
}

function findUserByIdentifier(user: UserSignIn) {
    return prisma.user.findFirst({
        where: {
            OR: [
                {email: normaliseIdentifier(user.identifier)},
                {username: normaliseIdentifier(user.identifier)}
            ]
        },
    });
}

export {createUser, findUserByIdentifier};