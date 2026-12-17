import bcrypt from "bcrypt";

async function hashPassword(password: string) {
    const saltRounds = 10;
    return await bcrypt.hash(password, saltRounds);
}

async function verifyPassword(password: string, hashedPassword: string) {
    return await bcrypt.compare(password, hashedPassword);
}

function normaliseIdentifier(input: string) {
    return input.normalize("NFKC").toLowerCase();
}

function normaliseUsernameDisplay(username: string) {
    return username.normalize("NFC").toLowerCase();
}

export {hashPassword, verifyPassword, normaliseIdentifier, normaliseUsernameDisplay};