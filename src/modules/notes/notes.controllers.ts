import type {Request, Response} from "express";
import {
    createNote as createNoteService,
    getUserNoteById as getUserNoteByIdService,
    updateNote as updateNoteService,
    deleteUserNote as deleteUserNoteService
} from "./notes.services";
import {CreateNoteInput, UpdateNoteInput} from "./notes.types";

export async function createNote(req: Request, res: Response) {
    const note: CreateNoteInput = req.body;
    const userId = req.session.user?.userId!;
    const createdNote = await createNoteService(userId, note);

    return res.status(201).json({
        "message": "Note created successfully",
        "data": createdNote
    });
}

export async function getUserNoteById(req: Request<{ noteId: string }>, res: Response) {
    const userId = req.session.user?.userId!;
    const noteId = req.params.noteId;
    const note = await getUserNoteByIdService(userId, noteId);

    return res.status(200).json({
        "message": "Note retrieved successfully",
        "data": note
    });
}

export async function updateNote(req: Request<{ noteId: string }>, res: Response) {
    const userId = req.session.user?.userId!;
    const noteId = req.params.noteId;
    const note: UpdateNoteInput = req.body;

    const updateNote = await updateNoteService(userId, noteId, note);
    return res.status(200).json({
        "message": "Note updated successfully",
        "data": updateNote
    });
}

export async function deleteUserNote(req: Request<{ noteId: string }>, res: Response) {
    const userId = req.session.user?.userId!;
    const noteId = req.params.noteId;

    const deleteNote = await deleteUserNoteService(userId, noteId);
    return res.status(200).json({
        "message": "Note deleted successfully",
        "data": deleteNote
    });
}