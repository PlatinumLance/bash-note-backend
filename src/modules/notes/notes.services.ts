import {createNote as createNoteRepository} from "./notes.repositories";
import {NoteInput} from "./notes.types";
import {AppError} from "../../middlewares/error.middleware";

export async function createNote(userId: string, note: NoteInput) {
    const createdNote = await createNoteRepository(userId, note);

    if (!createdNote) {
        throw new AppError("Failed to create note", 500);
    }

    return createdNote;
}