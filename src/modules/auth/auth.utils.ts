import bcrypt from "bcrypt";

async function hashPassword(password: string) {
	const saltRounds = 10;
	return await bcrypt.hash(password, saltRounds);
}

async function verifyPassword(password: string, hashedPassword: string) {
	return await bcrypt.compare(password, hashedPassword);
}

function normaliseIdentifier(input: string | null | undefined) {
	if (!input) {
		return null;
	}
	return input.normalize("NFKC").toLowerCase();
}

function normaliseUsernameDisplay(username: string | null | undefined) {
	if (!username) {
		return null;
	}
	return username.normalize("NFC");
}

export {hashPassword, verifyPassword, normaliseIdentifier, normaliseUsernameDisplay};