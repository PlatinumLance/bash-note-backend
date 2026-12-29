import {prisma} from "../../database/prisma";
import {NoteInput} from "./notes.types";
import {Prisma} from "../../../generated/prisma/client";

export async function createNote(userId: string, note: NoteInput) {
    return prisma.note.create({
        data: {
            userId: userId,
            format: note.format,
            title: note.title,
            content: note.content,
            richContent: note.richContent ?? Prisma.DbNull
        }
    });
}

export async function getNoteByNoteId(userId: string, noteId: string) {
    return prisma.note.findFirst({
        where: {
            userId: userId,
            noteId: noteId
        }
    });
}