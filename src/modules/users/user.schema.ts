type CreateUserRepositoryInput = {
	name?: string,
	email: string,
	passwordHash: string
}

type CreateUserServiceInput = {
	name?: string,
	email: string,
	password: string
}

export {CreateUserRepositoryInput, CreateUserServiceInput}