import {prisma} from "../../database/prisma";
import {CreateUserRepositoryInput} from "./user.schema";

async function createUser(user: CreateUserRepositoryInput) {
	const createdUser = await prisma.user.create({
		data: {
			name: user.name,
			email: user.email,
			passwordHash: user.passwordHash
		},
		select: {
			userId: true,
			name: true,
			email: true,
			createdAt: true
		}
	});

	return createdUser;
}

export {createUser};