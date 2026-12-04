import {createUser} from "./users.repository";
import type {CreateUserServiceInput, CreateUserRepositoryInput} from "./user.schema";
import {hashPassword} from "./user.utils";

async function signUp(user: CreateUserServiceInput) {
	const hashedPassword = await hashPassword(String(user.password));
	const repositoryInput: CreateUserRepositoryInput = {
		name: user.name,
		email: user.email,
		passwordHash: hashedPassword
	}
	const createdUser = await createUser(repositoryInput);
	return createdUser;
}

export {signUp};