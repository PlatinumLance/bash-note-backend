import {z} from "zod";
import {CreateUserSchema} from "./user.schema";

export type CreateUserServiceInput = z.infer<typeof CreateUserSchema>;

export type CreateUserRepositoryInput = {
	name?: string;
	username: string | null;
	email: string | null;
	passwordHash: string;
};