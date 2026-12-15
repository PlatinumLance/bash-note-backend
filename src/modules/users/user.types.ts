import {z} from "zod";
import {CreateUserSchema, SignInSchema, BaseUserSchema} from "./user.schema";

export type CreateUserServiceInput = z.infer<typeof CreateUserSchema>;

export type CreateUserRepositoryInput = {
    name?: string | null;
    email?: string | null;
    username?: string | null;
    passwordHash: string;
};

export type UserSignIn = z.infer<typeof SignInSchema>

export type UserWithoutPassword = {
    email: string | null
    username: string | null
    name: string | null
    userId: string
    createdAt: Date
    updatedAt: Date
}

