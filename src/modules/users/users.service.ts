import {createUser} from "./users.repository";
import type {CreateUserRepositoryInput, CreateUserServiceInput} from "./user.types";
import {hashPassword} from "./user.utils";

async function signUp(user: CreateUserServiceInput) {
	const hashedPassword = await hashPassword(String(user.password));

	const repositoryInput: CreateUserRepositoryInput = {
		name: user.name || null,
		email: user.email || null,
		username: user.username || null,
		passwordHash: hashedPassword
	};
	return await createUser(repositoryInput);
}

export {signUp};