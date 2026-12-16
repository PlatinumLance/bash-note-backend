import {createUser, findUserByIdentifier} from "./users.repository";
import {CreateUserRepositoryInput, CreateUserServiceInput, UserSignIn} from "./user.types";
import {hashPassword, verifyPassword} from "./user.utils";
import {AppError} from "../../middlewares/error.middleware";

async function signUp(user: CreateUserServiceInput) {
	const hashedPassword = await hashPassword(String(user.password));

	const repositoryInput: CreateUserRepositoryInput = {
		name: user.name || null,
		email: user.email || null,
		username: user.username || null,
		passwordHash: hashedPassword
	};

	const createdUser = createUser(repositoryInput);

	if (!createdUser) {
		throw new AppError("Failed to create user", 500);
	}

	return await createUser(repositoryInput);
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
		name: existingUser.name
	};
}

export {signUp, signIn};