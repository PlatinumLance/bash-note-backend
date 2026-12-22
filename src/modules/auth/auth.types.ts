import {z} from "zod";
import {CreateUserSchema, SignInSchema, BaseUserSchema} from "./auth.schemas";

export type CreateUserServiceInput = z.infer<typeof CreateUserSchema>;

export type CreateUserRepositoryInput = {
	name?: string | null;
	email?: string | null;
	username?: string | null;
	usernameDisplay?: string | null;
	passwordHash: string;
};

export type UserSignIn = z.infer<typeof SignInSchema>

export type UserWithoutPassword = {
    userId: string
    name?: string | null
	email?: string | null
	username?: string | null
    usernameDisplay?: string | null;
}

