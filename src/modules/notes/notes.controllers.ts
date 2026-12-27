import type {Request, Response} from "express";
import {createNote as createNoteService} from "./notes.services";
import {NoteInput} from "./notes.types";

export function testNote(req: Request, res: Response) {
    return res.status(200).json(
        {
            "success": true,
            "message": "Request received"
        }
    );
}

export async function createNote(req: Request, res: Response) {
    const note: NoteInput = req.body;
    const userId = req.session.user?.userId!;
    const createdNote = await createNoteService(userId, note);

    return res.status(201).json({
        "message": "Note created successfully",
        "data": createdNote
    });
}