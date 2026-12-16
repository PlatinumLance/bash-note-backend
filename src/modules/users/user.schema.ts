import {RefinementCtx, z} from "zod";

export const BaseUserSchema = z.object({
    email: z.string().trim().email("Email is invalid").optional(),
    username: z.string().trim().optional(),
    name: z.coerce.string().trim().optional(),
    password: z.coerce.string("Pass")
        .min(8, "Password must have at least 8 characters")
        .max(64, "Password must not exceed 64 characters")
        .regex(/[A-Z]/, "Password must include an uppercase letter")
        .regex(/[a-z]/, "Password must include a lowercase letter")
        .regex(/[0-9]/, "Password must include a number")
        .regex(/[!@#$%^&*(),.?":{}|<>]/, "Password must include a special character")
});

const requireEmailOrUsername = (
    val: { email?: string, username?: string },
    ctx: RefinementCtx
) => {
    if (!val.email && !val.username) {
        ctx.addIssue({
            code: "custom",
            message: "Provide at least an email or a username",
            path: ["email"]
        });
        ctx.addIssue({
            code: "custom",
            message: "Provide at least an email or a username",
            path: ["username"]
        });
    }
};

export const CreateUserSchema = BaseUserSchema.superRefine(requireEmailOrUsername);

// export const SignInSchema = BaseUserSchema.pick({
// 	email: true,
// 	username: true,
// }).extend({
// 	password: z.string()
// }).superRefine(requireEmailOrUsername)

export const SignInSchema = z.object({
    identifier: z.string("Please provide at least an email or a username").trim().min(1),
    password: z.string("Please provide a password").min(1)
});