import {PrismaPg} from "@prisma/adapter-pg";
import {PrismaClient} from "../../generated/prisma/client";
import {AppError} from "../middlewares/error.middleware";
const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
    throw new AppError("DATABASE_URL is not defined", 500)
}

const adapter = new PrismaPg({connectionString});
const prisma = new PrismaClient({adapter});

export {prisma};