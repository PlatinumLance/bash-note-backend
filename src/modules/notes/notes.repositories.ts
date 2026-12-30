import {prisma} from "../../database/prisma";
import {CreateNoteInput, UpdateNoteInput} from "./notes.types";
import {Prisma} from "../../../generated/prisma/client";

export async function getUserNoteById(userId: string, noteId: string) {
    return prisma.note.findFirst({
        where: {
            userId: userId,
            noteId: noteId
        }
    });
}

export async function createNote(userId: string, note: CreateNoteInput) {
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

export async function updateUserNoteById(userId: string, noteId: string, note: UpdateNoteInput) {
    return prisma.note.update({
        where: {
            userId: userId,
            noteId: noteId
        },
        data: {
            title: note.title,
            content: note.content,
            richContent: note.richContent as Prisma.JsonArray
        }
    });
}

export async function deleteUserNote(userId: string, noteId: string) {
    return prisma.note.delete({
        where: {
            userId: userId,
            noteId: noteId
        }
    });
}