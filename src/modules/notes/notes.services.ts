import {
    createNote as createNoteRepository,
    getUserNoteById as getUserNoteByIdRepository,
    patchNoteByNoteId
} from "./notes.repositories";
import {CreateNoteInput, UpdateNoteInput} from "./notes.types";
import {AppError} from "../../middlewares/error.middleware";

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
    const updateNote = await patchNoteByNoteId(userId, noteId, noteData);

    if (!updateNote) {
        throw new AppError("Note not found", 404);
    }

    return updateNote;
}