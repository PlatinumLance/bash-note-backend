import {prisma} from "../../database/prisma";
import {CreateUserRepositoryInput, UserSignIn} from "./user.types";
import {AppError} from "../../middlewares/error.middleware";
import {Prisma} from "../../../generated/prisma/client";
import {verifyPassword} from "./user.utils";

async function createUser(user: CreateUserRepositoryInput) {
	try {
		return await prisma.user.create({
			data: {
				name: user.name ?? null,
				email: user.email ?? null,
				username: user.username ?? null,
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

async function checkUserSignIn(user: UserSignIn) {
	const existingUser = await prisma.user.findFirst({
		where: {
			OR: [
				{email: user.identifier},
				{username: user.identifier}
			]
		},
	});

	if (!existingUser) {
		throw new AppError("Invalid email, username or password. Please try again", 401);
	}

	if (!await verifyPassword(user.password, existingUser.passwordHash)) {
		throw new AppError("Invalid email, username or password. Please try again", 401);
	}

	const {passwordHash, ...userWithoutPassword} = existingUser;

	return userWithoutPassword;
}

export {createUser, checkUserSignIn};