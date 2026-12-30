import {
    createNote as createNoteRepository,
    getUserNoteById as getUserNoteByIdRepository,
    updateUserNoteById,
    deleteUserNote as deleteUserNoteService
} from "./notes.repositories";
import {CreateNoteInput, UpdateNoteInput} from "./notes.types";
import {AppError} from "../../middlewares/error.middleware";
import {Prisma} from "../../../generated/prisma/client";

export async function createNote(userId: string, note: CreateNoteInput) {
    const createdNote = await createNoteRepository(userId, note);

    if (!createdNote) {
        throw new AppError("Failed to create note", 500);
    }

    return createdNote;
}

export async function getUserNoteById(userId: string, noteId: string) {
    const note = await getUserNoteByIdRepository(userId, noteId);

    if (!note) {
        throw new AppError("Note not found", 404);
    }

    return note;
}

export async function updateNote(userId: string, noteId: string, noteData: UpdateNoteInput) {
    try {
        return await updateUserNoteById(userId, noteId, noteData);
    } catch (e) {
        if (e instanceof Prisma.PrismaClientKnownRequestError) {
            if (e.code === "P2025") {
                throw new AppError("Note not found", 404);
            }
        }
        throw e;
    }
}

export async function deleteUserNote(userId: string, noteId: string) {
    try {
        return await deleteUserNoteService(userId, noteId);
    } catch (e) {
        if (e instanceof Prisma.PrismaClientKnownRequestError) {
            if (e.code === "P2025") {
                throw new AppError("Note not found", 404);
            }
        }
        throw e;
    }
}