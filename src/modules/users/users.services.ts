import {createUser, findUserByIdentifier} from "./users.repositories";
import {CreateUserRepositoryInput, CreateUserServiceInput, UserSignIn} from "./users.types";
import {hashPassword, verifyPassword} from "./users.utils";
import {AppError} from "../../middlewares/error.middleware";

async function signUp(user: CreateUserServiceInput) {
	const hashedPassword = await hashPassword(String(user.password));

	const repositoryInput: CreateUserRepositoryInput = {
		name: user.name || null,
		email: user.email || null,
		username: user.username || null,
		usernameDisplay: user.usernameDisplay || null,
		passwordHash: hashedPassword
	};

	const createdUser = await createUser(repositoryInput);

	if (!createdUser) {
		throw new AppError("Failed to create user", 500);
	}

	return createdUser;
}

async function signIn(user: UserSignIn) {
	const existingUser = await findUserByIdentifier(user);

	if (!existingUser) {
		throw new AppError("Invalid credentials", 401);
	}

	const isValidPassword = await verifyPassword(user.password, existingUser.passwordHash);

	if (!isValidPassword) {
		throw new AppError("Invalid credentials", 401);
	}

	return {
		userId: existingUser.userId,
		email: existingUser.email,
		username: existingUser.username,
		usernameDisplay: existingUser.usernameDisplay,
		name: existingUser.name
	};
}

export {signUp, signIn};