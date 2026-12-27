import {createNote as createNoteRepository, getNoteByNoteId as getNoteByNoteIdRepository} from "./notes.repositories";
import {NoteInput} from "./notes.types";
import {AppError} from "../../middlewares/error.middleware";

export async function createNote(userId: string, note: NoteInput) {
    const createdNote = await createNoteRepository(userId, note);

    if (!createdNote) {
        throw new AppError("Failed to create note", 500);
    }

    return createdNote;
}

export async function getNoteByNoteId(userId: string, noteId: string) {
    const note = await getNoteByNoteIdRepository(userId, noteId);

    if (!note) {
        throw new AppError("Note not found", 404);
    }

    return note;
}