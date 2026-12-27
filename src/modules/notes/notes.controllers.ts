import type {Request, Response} from "express";
import {createNote as createNoteService, getNoteByNoteId as getNoteByNoteIdService} from "./notes.services";
import {NoteInput} from "./notes.types";

export async function createNote(req: Request, res: Response) {
    const note: NoteInput = req.body;
    const userId = req.session.user?.userId!;
    const createdNote = await createNoteService(userId, note);

    return res.status(201).json({
        "message": "Note created successfully",
        "data": createdNote
    });
}

export async function getNoteByNoteId(req: Request<{ noteId: string }>, res: Response) {
    const userId = req.session.user?.userId!;
    const noteId = req.params.noteId;
    const note = await getNoteByNoteIdService(userId, noteId);

    return res.status(200).json({
        "message": "Note retrieved successfully",
        "data": note
    });
}