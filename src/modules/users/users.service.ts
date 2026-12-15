import {checkUserSignIn, createUser} from "./users.repository";
import {CreateUserRepositoryInput, CreateUserServiceInput, UserSignIn} from "./user.types";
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

async function signIn(user: UserSignIn) {
	return await checkUserSignIn(user);
}

export {signUp, signIn};